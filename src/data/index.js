// ================================
// STATIC DATA & CONSTANTS
// ================================

const EXERCISES = [
  // ── PHYSICAL MOVEMENT ──────────────────────────────────────────────────────
  {
    id:'morning-walk', icon:'🌅', title:'The First Step of the Morning',
    sub:'10 min · Outdoors · Movement',
    desc:'Take a 10-minute walk before starting your workday. Your first steps set the rhythm for your whole day.',
    full:'Let fresh air power up your focus before your first meeting. Walking in the morning activates your body, clears mental fog, and signals to your brain that the day has begun with intention.',
    tags:['movement','individual'], leaves:50,
    steps:['Step outside before opening your laptop.','Walk at an easy pace for 10 minutes.','Leave your phone in your pocket — just observe.','Notice the light, sounds, and air around you.','Return and start your day with fresh energy.']
  },
  {
    id:'radio-taiso', icon:'📻', title:'Radio Taiso Revival',
    sub:'3 min · With team · Movement',
    desc:'Gather your team for 3 minutes of radio calisthenics and share a photo.',
    full:'Revive the classic "your grandparents knew what they were doing" ritual. Radio taiso improves circulation, loosens joints, and creates a shared team moment. Bonus points if someone leads from memory.',
    tags:['movement','team'], leaves:100,
    steps:['Gather your team in an open area.','Find a radio taiso track or video.','Follow the movements together for 3 minutes.','Take a group photo after!','Share in the team channel and collect your leaves.']
  },
  {
    id:'fuji-ascent', icon:'🗻', title:'Mount Fuji Ascent',
    sub:'Ongoing · Company-wide · Movement',
    desc:'The entire company collectively logs steps to virtually climb Mount Fuji (equivalent to ~21,000 flights of stairs).',
    full:'Mount Fuji stands at 3,776 meters — a symbol of Japan\'s endurance and beauty. Together, every step every colleague takes adds to our collective climb. When we reach the summit, the whole company celebrates.',
    tags:['movement','company'], leaves:200,
    steps:['Log your daily step count in the app.','Every 1,000 steps = one flight up the mountain.','Watch the company progress bar climb.','Cheer on colleagues who are leading the ascent.','Celebrate together when the company reaches the summit!']
  },
  {
    id:'stretch-quest', icon:'🏅', title:'Desk Stretch Quest',
    sub:'2 min · At desk · Movement',
    desc:'Complete a 2-minute guided desk stretch set and unlock today\'s stretch badge.',
    full:'Your shoulders carry enough stress already — give them a 2-minute vacation. This guided stretch targets the neck, shoulders, and wrists: the three biggest tension zones for desk workers.',
    tags:['movement','quick','desk','individual'], leaves:30,
    steps:['Sit up straight and push your chair back slightly.','Neck rolls: 5 slow circles each direction.','Shoulder rolls: 5 forward, 5 backward.','Wrist stretch: extend arm, gently pull fingers back — hold 10s each side.','Deep breath in — exhale and release. Badge unlocked!']
  },
  {
    id:'walking-meeting', icon:'👟', title:'Walking Meeting',
    sub:'20–30 min · Outdoors · Movement',
    desc:'Hold your next team sync on foot instead of in a conference room.',
    full:'Research shows walking meetings boost creative output by 60% — and you get fresh air as a bonus. Walking side-by-side changes the dynamic: less hierarchy, more open thinking.',
    tags:['movement','team'], leaves:80,
    steps:['Propose a walking format for your next team sync.','Choose a route near your office.','Brief everyone: phones away, focus on the discussion.','Walk and talk for 20–30 minutes.','Log it in the app when you return.']
  },
  // ── MINDFULNESS & BREATHING ────────────────────────────────────────────────
  {
    id:'team-silence', icon:'🤫', title:'Team Silence',
    sub:'5 min · With team · Meditation',
    desc:'Your entire team shares 5 minutes of quiet together — no screens, no talking, just breathing and resetting.',
    full:'Silence shared is twice as powerful. Stepping away from screens together creates a collective reset — lowering cortisol, improving focus, and reminding everyone that rest is productive.',
    tags:['meditation','team'], leaves:80,
    steps:['Agree on a 5-minute silence window with your team.','Everyone puts down their devices.','Sit comfortably and breathe naturally.','If thoughts arise, gently return to your breath.','Reconnect with a smile when the 5 minutes end.']
  },
  {
    id:'full-moon-pause', icon:'🌕', title:'Full Moon Pause',
    sub:'10 min · Company-wide · Meditation',
    desc:'On each full moon, the whole company pauses for a 10-minute guided evening meditation.',
    full:'Once a month, find your calm under the same sky as every colleague across the company. The full moon has marked time for humans for millennia — use it as a reminder to pause, breathe, and reconnect with what matters.',
    tags:['meditation','company'], leaves:150,
    steps:['Check the app for this month\'s full moon date.','At the designated time, find a quiet spot.','Join the live guided meditation via the app.','Sit comfortably and follow the voice guidance.','Log your completion and earn your moon badge.']
  },
  // ── SOCIAL CONNECTION ──────────────────────────────────────────────────────
  {
    id:'omoiyari-note', icon:'💌', title:'Omoiyari Note',
    sub:'3 min · Anywhere · Social',
    desc:'Send a short message of thanks or encouragement to a colleague today. Two sentences. That\'s all it takes.',
    full:'"Omoiyari" (思いやり) means considerate empathy — caring for others before being asked. Two sentences are all it takes to brighten someone\'s afternoon and strengthen your team\'s bonds.',
    tags:['social','quick','individual'], leaves:40,
    steps:['Think of one colleague who helped or inspired you recently.','Open a message — email, Teams, or a handwritten note.','Write 2 sentences: what they did and how it made you feel.','Send it without overthinking.','Log your act of omoiyari in the app.']
  },
  {
    id:'lunch-roulette', icon:'🎲', title:'Cross-Team Lunch Roulette',
    sub:'30 min · Cafeteria · Social',
    desc:'Get randomly matched with someone from another department for lunch or coffee.',
    full:'One conversation, one new perspective. Discover what your company looks like from a completely different floor. Cross-functional relationships spark innovation and make the workplace more human.',
    tags:['social','team'], leaves:75,
    steps:['Sign up in the app to join this week\'s Lunch Roulette.','Get your random match notification.','Reach out to schedule a 30-min lunch or coffee.','Talk about anything — no work agenda required.','Log your meet-up and earn your leaves.']
  },
  {
    id:'gratitude-day', icon:'🙏', title:'Gratitude Day',
    sub:'All day · Company-wide · Social',
    desc:'For one day, the entire company contributes to a digital appreciation wall. Tag a colleague who made your week better.',
    full:'Watch the wall fill up with collective gratitude. Companies with strong appreciation cultures have 31% lower turnover — and much better Mondays.',
    tags:['social','company'], leaves:100,
    steps:['Open the company appreciation wall in the app.','Think of a colleague who made a difference recently.','Write their name and one specific reason you\'re grateful.','Post it to the wall — publicly or anonymously.','Read others\' messages and let the gratitude flow back to you.']
  },
  // ── NUTRITION & HYDRATION ──────────────────────────────────────────────────
  {
    id:'water-rhythm', icon:'💧', title:'Water Rhythm',
    sub:'All day · Anywhere · Nutrition',
    desc:'Log 8 glasses of water throughout your workday. Notice how your focus sharpens as you stay hydrated.',
    full:'Set a reminder for every hour and watch the difference. Even mild dehydration (1–2%) causes measurable drops in concentration and mood. Eight glasses a day is one of the fastest wellness wins available.',
    tags:['nutrition','quick','individual'], leaves:30,
    steps:['Set an hourly reminder on your phone.','Keep a water bottle visible on your desk.','Drink one full glass each hour.','Log each glass in the app as you go.','Complete all 8 glasses before you close your laptop.']
  },
  {
    id:'shun-week', icon:'🍱', title:'Shun Week 旬ウィーク',
    sub:'1 week · Company-wide · Nutrition',
    desc:'Eat one seasonal food each day for a week and log what you discovered. Spring bamboo, summer peach, autumn mushroom, winter mikan.',
    full:'Japan celebrates 旬 (shun) — ingredients at their seasonal peak, when they\'re most nutritious and most delicious. Eating with the seasons reconnects us to the natural world and to Japanese culinary wisdom.',
    tags:['nutrition','company'], leaves:200,
    steps:['Check the seasonal food guide in the app for this week.','Each day, choose and eat one shun ingredient.','Log the food and a quick note — taste, texture, discovery.','Share a photo in the company channel if you\'d like.','Complete all 7 days to earn the full Shun badge.']
  },
  {
    id:'team-veggie-check', icon:'🥬', title:'Afternoon Vegetable Check',
    sub:'5 min · Wellness Lounge · Nutrition',
    desc:'Your entire team checks their vegetable score at the Wellness Lounge. Whoever improves most by week\'s end wins!',
    full:'Non-invasive spectroscopy measures your carotenoid levels — a reliable proxy for vegetable consumption. Going as a team makes it social and accountable. May the greenest colleague win.',
    tags:['nutrition','lounge','team'], leaves:50,
    steps:['Head to the Wellness Lounge (2nd floor) with your team.','Queue up at the Veggie Score station.','Place your palm on the sensor and wait 30 seconds.','Log your score in the app.','Check back at the end of the week to see who improved most.']
  },
  // ── SLEEP ──────────────────────────────────────────────────────────────────
  {
    id:'oyasumi-countdown', icon:'🌙', title:'Oyasumi Countdown',
    sub:'Evening · At home · Sleep',
    desc:'Set a bedtime target and log when you actually turn off the lights. Track your sleep pattern over a week.',
    full:'"Oyasumi nasai" (おやすみなさい) isn\'t just a goodnight — it\'s a commitment to your tomorrow self. A well-rested you is the most productive, creative, and genki version of you.',
    tags:['sleep','individual'], leaves:50,
    steps:['Set your target bedtime in the app.','One hour before: put devices on silent, dim the lights.','Wind down with a calm activity — reading, stretching, tea.','When you get into bed, log your actual time in the app.','Do this for 7 nights to see your sleep pattern emerge.']
  },
  {
    id:'dream-team', icon:'😴', title:'Dream Team',
    sub:'5 nights · Team · Sleep',
    desc:'Can your entire team average 7+ hours of sleep for five consecutive work nights?',
    full:'When the whole team sleeps well, Monday meetings become genuinely bearable — and creative thinking, empathy, and decision-making all improve. Sleep is the ultimate team performance tool.',
    tags:['sleep','team'], leaves:120,
    steps:['Opt your team into the Dream Team challenge.','Each night, log your sleep duration in the app.','The app shows your team\'s anonymous average each morning.','Support each other — no late-night pings allowed this week!','Hit the 7-hour average for 5 nights to unlock the badge.']
  },
  {
    id:'golden-sleep-week', icon:'⭐', title:'Golden Sleep Week',
    sub:'1 week · Company-wide · Sleep',
    desc:'Everyone tracks sleep for a full week. See aggregated company sleep data and aim for the 7-hour average.',
    full:'During this company-wide campaign, discover how rest fuels our collective energy. Anonymous data shows the company\'s sleep patterns — and how better rest correlates with happier, more productive days.',
    tags:['sleep','company'], leaves:150,
    steps:['Opt in to Golden Sleep Week via the app.','Each night for 7 days, log your sleep and wake time.','Check the anonymous company sleep dashboard each morning.','Aim to contribute to the company-wide 7-hour average.','Complete all 7 nights to earn your Golden Sleep badge.']
  },
  // ── LEARNING ───────────────────────────────────────────────────────────────
  {
    id:'brain-boost', icon:'🧠', title:'Five-Minute Brain Boost',
    sub:'5 min · Anywhere · Learning',
    desc:'Spend 5 minutes learning something completely new — a word, a fact, a skill tip. Log what you learned.',
    full:'Small curiosity, compounding returns. Each micro-learning moment builds new neural pathways and keeps the brain agile. A word in another language, a historical fact, a technique from a completely different field.',
    tags:['learning','quick','individual'], leaves:30,
    steps:['Set a 5-minute timer.','Choose a topic you know nothing about — dictionary, Wikipedia, or podcast.','Absorb with full attention: no multitasking.','Write one sentence summarising what you learned.','Log it in the app and keep the curiosity going.']
  },
  {
    id:'knowledge-swap', icon:'🔄', title:'Knowledge Swap',
    sub:'12 min · With team · Learning',
    desc:'Every team member teaches the group one thing in 2 minutes — a life hack, a skill, a fun fact.',
    full:'Six people, twelve minutes, six new ideas. Collective wisdom grows fastest when shared freely. Knowledge Swap builds psychological safety and reminds everyone that each person in the room knows something no one else does.',
    tags:['learning','team'], leaves:80,
    steps:['Schedule a 15-minute Knowledge Swap session with your team.','Each person prepares one 2-minute thing to share.','Go around the room — no interruptions, full attention.','End with one "wow, I didn\'t know that!" moment from each person.','Log the session and collect your leaves.']
  },
  {
    id:'kaizen-corner', icon:'💡', title:'Kaizen Corner',
    sub:'Monthly · Company-wide · Learning',
    desc:'Submit one small improvement idea for the workplace, a process, or team life. The best ideas get implemented.',
    full:'Small changes, big impact — the kaizen (改善) spirit lives here. Kaizen means "change for better": the belief that continuous small improvements, made by everyone, compound into transformation. Your idea might be the one that changes everything.',
    tags:['learning','company'], leaves:150,
    steps:['Reflect on one thing that could work better — a process, a space, a habit.','Submit your improvement idea via the Kaizen Corner in the app.','Ideas are reviewed by the wellness team monthly.','The best ideas are put to a company vote.','Winning ideas get implemented — and their authors recognized!']
  },
  // ── ORIGINAL EXERCISES ─────────────────────────────────────────────────────
  {
    id:'box-breath', icon:'🌊', title:'Box Breathing',
    sub:'5 min · At desk · Breathing',
    desc:'Used by Navy SEALs to stay calm under pressure. In for 4, hold, out for 4, hold — repeat.',
    full:'Box breathing balances your CO₂ and O₂ levels, creating a calm, focused state. Even one round brings your heart rate down noticeably.',
    tags:['breathing','quick','desk'], leaves:10,
    steps:['Exhale all air slowly for 4 counts.','Hold empty for 4 counts.','Inhale through nose for 4 counts.','Hold full for 4 counts.','Repeat 4 times.']
  },
  {
    id:'478', icon:'🌬️', title:'4-7-8 Breathing',
    sub:'5 min · At desk · Breathing',
    desc:'A calming breathing technique to reduce anxiety instantly — in for 4, hold 7, exhale 8.',
    full:'The 4-7-8 method acts as a natural tranquilizer for the nervous system. Dr. Andrew Weil calls it "the most powerful relaxation technique" in his practice.',
    tags:['breathing','quick','desk'], leaves:10,
    steps:['Sit comfortably and close your eyes.','Breathe in through nose for 4 seconds.','Hold your breath for 7 seconds.','Exhale completely through mouth for 8 seconds.','Repeat 3–4 cycles.']
  },
  {
    id:'mindful', icon:'🧘', title:'Guided Mindfulness',
    sub:'10 min · Quiet space · Meditation',
    desc:'A simple 10-minute mindfulness session to center yourself during the workday.',
    full:'Mindfulness meditation reduces rumination, lowers cortisol, and improves focus. Even 10 minutes has measurable effects on mood and attention span.',
    tags:['meditation'], leaves:15,
    steps:['Find a quiet spot and sit comfortably.','Close your eyes and take 3 deep breaths.','Focus on the sensation of breathing.','When thoughts arise, gently return to breath.','Slowly open eyes after 10 minutes.']
  },
  {
    id:'stretch', icon:'🙆', title:'Desk Stretch Routine',
    sub:'5 min · At desk · Movement',
    desc:'5-minute stretch for neck, shoulders and back — no mat or space needed.',
    full:'Long periods of sitting cause muscle tension and poor circulation. This quick routine targets the most common tension spots for office workers.',
    tags:['movement','quick','desk'], leaves:10,
    steps:['Neck rolls: 5 slow circles each direction.','Shoulder shrugs: hold 5s, release — repeat 5×.','Chest opener: clasp hands behind back and lift.','Seated forward fold: lean over your thighs.','Wrist stretches: extend arm, pull fingers back.']
  },
  {
    id:'walk', icon:'🚶', title:'Take a Walk',
    sub:'10–15 min · Outdoors · Movement',
    desc:'Step outside for 10 minutes. Fresh air and gentle movement boost mood and energy.',
    full:'Walking is one of the most effective and accessible forms of exercise. A short walk reduces cortisol and significantly improves mood and creativity.',
    tags:['movement'], leaves:15,
    steps:['Set a 10-minute timer.','Leave your screen behind.','Walk at an easy, comfortable pace.','Notice 5 things you see, 3 sounds you hear.','Return feeling refreshed!']
  },
  {
    id:'water', icon:'💧', title:'Hydration Check',
    sub:'1 min · Anywhere · Quick',
    desc:'Drink a full glass of water. Dehydration is a hidden cause of fatigue and poor focus.',
    full:'Even mild dehydration (1–2%) causes significant drops in concentration and mood. Aim for 8 glasses per day — this is one of the fastest wellness wins available.',
    tags:['quick'], leaves:5,
    steps:['Get up from your desk.','Pour yourself a full glass of water.','Drink it slowly and mindfully.','Notice how it refreshes you.']
  },
  {
    id:'doodle', icon:'🎨', title:'Mindful Doodling',
    sub:'5 min · At desk · Creative',
    desc:'Grab a pen and doodle freely for 5 minutes. No artistic skill needed — just create!',
    full:'Doodling is a proven stress reliever that activates the creative brain, reduces analytical overthinking, and helps process emotions in a gentle, playful way.',
    tags:['creative','quick','desk'], leaves:10,
    steps:['Grab any paper and pen.','Set a 5-minute timer.','Draw freely — shapes, patterns, anything!','Don\'t judge the doodles, just flow.','Notice how your mind feels after.']
  },
  {
    id:'gratitude', icon:'🌸', title:'3 Gratitudes',
    sub:'3 min · Anywhere · Creative',
    desc:'Write three things you\'re grateful for today. Rewires the brain toward positivity.',
    full:'Regular gratitude practice increases happiness by up to 25%, reduces depression symptoms, and improves sleep quality. Three is the optimal — specific and manageable.',
    tags:['creative','quick'], leaves:10,
    steps:['Open your notes app or grab paper.','Think of 3 specific things you appreciate today.','Write each one with a sentence of detail.','Read them back to yourself.','Carry this feeling through your day.']
  },
  {
    id:'veggie', icon:'🥦', title:'Veggie Level Scan',
    sub:'5 min · Wellness Lounge · Tech',
    desc:'Use the Wellness Lounge scanner to check your vegetable micronutrient score.',
    full:'The Veggie Scanner uses non-invasive spectroscopy to estimate your carotenoid levels — a proxy for vegetable consumption. Track improvements over time!',
    tags:['lounge'], leaves:20,
    steps:['Head to the Wellness Lounge (2nd floor).','Approach the Veggie Score station.','Place your palm on the sensor.','Wait 30 seconds for your score.','Log your result in the app.']
  },
  {
    id:'aroma', icon:'🌺', title:'Mood Aromatherapy',
    sub:'10 min · Wellness Lounge · Tech',
    desc:'Choose an aroma blend matched to your mood at the Wellness Lounge aroma station.',
    full:'Aromatherapy has documented effects on mood and stress. Our AI-powered station matches essential oil blends to your current emotional state — lavender for calm, citrus for energy.',
    tags:['lounge'], leaves:15,
    steps:['Visit the Wellness Lounge (2nd floor).','Select your current mood on the screen.','The system recommends a blend for you.','Sit in the aroma pod for 10 minutes.','Return to your desk feeling refreshed!']
  }
];

const EVENTS = {
  yoga: {
    badge:'CLASS', title:'Mindful Morning Yoga',
    desc:'A 45-minute guided yoga session to start your workday right. Suitable for all levels. Bring your mat or borrow one from the wellness room.',
    date:'June 12, 2024 · 8:00 AM', location:'Conference Room B / Zoom', joined:25
  },
  ergonomics: {
    badge:'SEMINAR', title:'Desk Ergonomics Workshop',
    desc:'Learn how to optimise your workspace for physical health. Our certified expert will guide you through posture corrections, desk setup tips and stretches to prevent strain.',
    date:'June 15, 2024 · 2:00 PM', location:'Main Hall', joined:42
  },
  steps: {
    badge:'CHALLENGE', title:'Inter-Department Steps Challenge',
    desc:'Team up with your department to reach 1 million collective steps by July 31st! Winning department gets a team lunch on the company!',
    date:'July 1 – July 31, 2024', location:'Company-wide · Global', joined:156
  }
};

const CHALLENGE_META = {
  water:      { emoji:'💧', title:'Drink 8 Glasses of Water',    desc:'Stay hydrated all day — log it when done!',                           leaves:10  },
  jog:        { emoji:'🏃', title:'Go for a 20-min Jog',         desc:'Get outside for a run and feel the energy!',                          leaves:20  },
  meditation: { emoji:'🧘', title:'Join a Meditation Session',    desc:'Spend quiet time in the Wellness Lounge.',                            leaves:20  },
  veggies:    { emoji:'🥦', title:'Boost Your Veggie Score',      desc:'Measure your score and eat more vegetables today.',                   leaves:30  },
  mountain:   { emoji:'🗻', title:'Climb 10 Flights of Stairs',  desc:'Take the stairs instead of the elevator — 10 floors up and feel it!', leaves:25  },
};

const EM_EMOTIONS = [
  { key:'joy',      label:'Joy',      emoji:'🌟', color:'#f5c800', bg:'rgba(245,200,0,0.20)' },
  { key:'calm',     label:'Calm',     emoji:'🌊', color:'#64b5f6', bg:'rgba(100,181,246,0.20)' },
  { key:'love',     label:'Love',     emoji:'💗', color:'#f06292', bg:'rgba(240,98,146,0.20)' },
  { key:'surprise', label:'Surprise', emoji:'✨', color:'#ba68c8', bg:'rgba(186,104,200,0.20)' },
  { key:'fear',     label:'Fear',     emoji:'😰', color:'#78909c', bg:'rgba(120,144,156,0.20)' },
  { key:'sadness',  label:'Sadness', emoji:'💧', color:'#42a5f5', bg:'rgba(66,165,245,0.20)' },
  { key:'anger',    label:'Anger',    emoji:'🔥', color:'#ef5350', bg:'rgba(239,83,80,0.20)' },
  { key:'disgust',  label:'Disgust',  emoji:'🌿', color:'#66bb6a', bg:'rgba(102,187,106,0.20)' }
];

// Emotion wheel SVG dimensions
export const WH_CX = 230, WH_CY = 230, WH_R = 140;

const LB_COLLEAGUES = [
  { name:'Tanaka Yuki',     dept:'Engineering' },
  { name:'Sato Hiroshi',    dept:'Design' },
  { name:'Yamamoto Aiko',   dept:'HR' },
  { name:'Nakamura Kenji',  dept:'Sales' },
  { name:'Kobayashi Mia',   dept:'Marketing' },
  { name:'Ito Daichi',      dept:'Finance' },
  { name:'Watanabe Sara',   dept:'Product' },
  { name:'Suzuki Taro',     dept:'Operations' },
  { name:'Hayashi Ren',     dept:'Legal' },
];

const FUN_FACTS = [
  '🌿 10 deep breaths can lower your heart rate by up to 10 bpm.',
  '💧 Drinking water first thing in the morning boosts your metabolism by ~30%.',
  '🚶 A 20-minute walk increases creative thinking by an average of 81%.',
  '🧘 Just 5 minutes of mindfulness a day can reduce anxiety by 30% over 8 weeks.',
  '🌸 Gratitude journaling for 2 weeks increases long-term happiness by 10%.',
  '😊 Smiling — even when you\'re not happy — reduces stress hormones by 23%.',
  '🌲 Spending 20 minutes in nature significantly lowers cortisol levels.',
  '😴 A 20-minute nap improves alertness and performance without grogginess.',
  '🥦 Vegetables rich in folate (spinach, broccoli) directly support brain health.',
  '🎵 Listening to music you love releases dopamine — the feel-good chemical.',
];

export { EXERCISES, EVENTS, CHALLENGE_META, EM_EMOTIONS, LB_COLLEAGUES, FUN_FACTS };
