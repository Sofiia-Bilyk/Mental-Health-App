const translations = {
  // ═══════════════════════════════════════════════════════════════════════════
  // ENGLISH
  // ═══════════════════════════════════════════════════════════════════════════
  en: {
    // ── Navigation ──────────────────────────────────────────────────────────
    nav: { home: 'Home', track: 'Track', goals: 'Goals', activities: 'Activities', profile: 'Profile' },

    // ── Layout ──────────────────────────────────────────────────────────────
    layout: { loading: '🌿 Loading...' },

    // ── Login ───────────────────────────────────────────────────────────────
    login: {
      title: 'Shiawase',
      subtitle: 'Wellness for your workday',
      signIn: 'Sign In',
      signUp: 'Sign Up',
      createAccount: 'Create Account',
      fullName: 'Full Name',
      email: 'Email',
      password: 'Password',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@company.com',
      passwordPlaceholder: 'Min 6 characters',
      pleaseWait: 'Please wait…',
      noAccount: "Don't have an account?",
      haveAccount: 'Already have an account?',
      signUpLink: 'Sign up',
      signInLink: 'Sign in',
      toastEmailPass: 'Please enter email and password 🌱',
      toastMinChars: 'Password must be at least 6 characters',
      toastCreated: 'Account created! Check your email to confirm, or sign in now ✓',
      toastWelcome: 'Welcome back! 🌿',
    },

    // ── Home ────────────────────────────────────────────────────────────────
    home: {
      welcomeBack: 'Welcome back,',
      tapMood: 'Tap to log your mood →',
      upcomingEvents: 'Upcoming Events',
      registered: 'Registered',
      recommendedForYou: 'Recommended For You',
      timeToMove: '🚶 Time to Move?',
      timeToMoveDesc: "It's been a while since your last activity. A quick walk can do wonders!",
      exploreActivities: 'Explore Activities',
      timeMessages: {
        dawn: { emoji: '🌅', msg: 'Ohayou! 🌸', sub: 'A peaceful dawn awaits. How are you feeling?' },
        morning: { emoji: '🌿', msg: 'Good morning! 🌱', sub: 'Start your day with intention. How are you?' },
        afternoon: { emoji: '🌻', msg: 'Konnichiwa! ☀️', sub: 'Hope your afternoon is bright. How are you doing?' },
        evening: { emoji: '🌸', msg: 'Konbanwa! 🌙', sub: 'Wind down gently. How was your day?' },
        night: { emoji: '🦉', msg: 'Still here? 🌙', sub: 'Rest matters too. How are you feeling right now?' },
      },
    },

    // ── Track ────────────────────────────────────────────────────────────────
    track: {
      title: 'Track Wellness',
      subtitle: 'Consistency is the key to progress.',
      leafLeaders: '🏆 Leaf Leaders',
      yourStats: 'Your Stats',
      thisWeek: 'This Week',
      minutesActive: 'minutes active',
      leavesEarned: 'Leaves Earned',
      totalCollected: 'total collected',
      activities: 'Activities',
      loggedTotal: 'logged total',
      moodLogs: 'Mood Logs',
      diaryEntries: 'diary entries',
      activityMins: 'Activity (mins) · Last 7 Days',
      noActivity: 'No activity logged this week yet. Start today! 🌿',
      wheelOfEmotions: 'Wheel of Emotions',
      wheelCaption: 'Log an Emotional Map to see your averages',
      wheelCaptionAvg: 'Average from {count} emotional map{s}',
      seeAllLogs: '📖 See All Logs',
      recentActivity: 'Recent Activity',
      addNewData: '＋ Add New Data',
      activity: 'Activity',
      moodStress: 'Mood & Stress',
      activityType: 'Activity Type',
      duration: 'Duration (mins)',
      minutes: 'minutes',
      notesOptional: 'Notes (optional)',
      howFeeling: 'How are you feeling?',
      saveEntry: 'Save Entry',
      saving: 'Saving…',
      currentMood: 'Current Mood',
      stressLevel: 'Stress Level (1–10)',
      whatsOnMind: "What's on your mind?",
      toastActivityLogged: '{type} logged! +5 🍃',
      toastWellnessSaved: 'Wellness entry saved! +5 🍃',
      dayLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      activityTypes: [
        { value: 'Walking', label: 'Walking' },
        { value: 'Running', label: 'Running' },
        { value: 'Yoga', label: 'Yoga' },
        { value: 'Cycling', label: 'Cycling' },
        { value: 'Meditation', label: 'Meditation' },
        { value: 'Stretching', label: 'Stretching' },
        { value: 'Swimming', label: 'Swimming' },
        { value: 'Strength Training', label: 'Strength Training' },
        { value: 'Other', label: 'Other' },
      ],
      moodOpts: [
        { emoji: '😄', label: 'Great' },
        { emoji: '😊', label: 'Good' },
        { emoji: '😐', label: 'Okay' },
        { emoji: '😔', label: 'Low' },
        { emoji: '😢', label: 'Sad' },
      ],
    },

    // ── Goals ────────────────────────────────────────────────────────────────
    goals: {
      title: 'Your Goals',
      subtitle: 'Personal and team challenges.',
      challengeForToday: 'CHALLENGE FOR TODAY',
      markComplete: 'Mark as Complete ✓',
      completed: '✓ Completed!',
      addEntry: '+ Add Entry',
      save: 'Save',
      cancel: 'Cancel',
      justStarted: 'Just started',
      noDeadline: 'No deadline set',
      createNewGoal: '+ Create New Goal',
      toastComplete: 'Challenge complete! Great work today 🌿',
      toastValidNum: 'Please enter a valid number',
      toastAdded: 'Added {value} {unit}! Keep going 🍃',
      target: 'Target: {target} {unit}',
    },

    // ── Activities ──────────────────────────────────────────────────────────
    activities: {
      title: 'Activities',
      subtitle: 'Quick activities for your wellbeing — earn 🍃 leaves for every one!',
      filters: [
        { id: 'all', label: '🌿 All' },
        { id: 'individual', label: '👤 Individual' },
        { id: 'team', label: '👥 Team' },
        { id: 'company', label: '🏢 Company-wide' },
        { id: 'quick', label: '⚡ Quick (<5 min)' },
        { id: 'movement', label: '🚶 Movement' },
        { id: 'breathing', label: '🌬️ Breathing' },
        { id: 'meditation', label: '🧘 Meditation' },
        { id: 'social', label: '🤝 Social' },
        { id: 'nutrition', label: '🥗 Nutrition' },
        { id: 'sleep', label: '😴 Sleep' },
        { id: 'learning', label: '📚 Learning' },
        { id: 'creative', label: '🎨 Creative' },
        { id: 'lounge', label: '🌿 Wellness Lounge' },
        { id: 'desk', label: '🖥️ At Desk' },
      ],
    },

    // ── Profile ─────────────────────────────────────────────────────────────
    profile: {
      editProfile: 'Edit Profile',
      leavesCollected: 'leaves collected',
      viewPlantation: 'View plantation →',
      controlMode: 'Control Mode',
      background: 'Background',
      notifications: 'Notifications',
      privacySettings: 'Privacy Settings',
      connectedApps: 'Connected Apps',
      mentalHealthSupport: 'Mental Health Support',
      resourcesSupport: 'Resources & Support in Japan',
      hotlinesDesc: 'Hotlines, counseling & SOS services',
      logOut: 'Log Out',
      language: 'Language',
    },

    // ── Mood Overlay ────────────────────────────────────────────────────────
    mood: {
      title: 'How are you feeling?',
      subtitle: 'Your feelings matter. Take a moment.',
      emotionalMap: '🗺️ Emotional Map',
      tellMore: 'Tell me more (optional)',
      placeholder: "What's on your mind today?",
      addToDiary: 'Add to Diary 📖',
      toastPick: 'Please choose a mood first 💚',
      toastLogged: '{emoji} Mood logged — added to your diary!',
      moodOpts: [
        { emoji: '😄', label: 'Radiant' },
        { emoji: '😊', label: 'Good' },
        { emoji: '😐', label: 'Neutral' },
        { emoji: '😔', label: 'Low' },
        { emoji: '😢', label: 'Sad' },
        { emoji: '😤', label: 'Stressed' },
      ],
    },

    // ── Challenge Overlay ───────────────────────────────────────────────────
    challenge: {
      title: "Today's Challenges",
      subtitle: 'Choose one to complete and earn leaves!',
      loginBonus: '🍃 +5 leaves just for opening the app today!',
      acceptChallenge: 'Accept Challenge 🍃',
      maybeLater: 'Maybe Later',
      toastPick: 'Please pick a challenge first! 🌿',
      toastAccepted: 'Challenge accepted! +{leaves} 🍃 leaves. Go for it!',
      subs: {
        water: 'Small · Anytime · 10 sec to log',
        jog: 'Medium · Outdoors · 20 min',
        meditation: 'Medium · Wellness Lounge',
        veggies: 'Weekly · Measure in Wellness Lounge',
        mountain: 'Medium · Take the stairs · 10 floors',
      },
    },

    // ── Plantation Overlay ──────────────────────────────────────────────────
    plantation: {
      title: '🌿 Your Plantation',
      leavesCollected: 'Leaves collected',
      freeCoffee: 'Free Coffee Awaits!',
      freeCoffeeDesc: 'You have enough leaves to redeem a free coffee or tea at the office cafeteria. 🎉',
      getCoffee: '☕ Get Coffee',
      backToApp: 'Back to App',
      msgs: [
        'Your seedlings are just waking up! 🌱',
        'Tiny sprouts are pushing through! 🌱',
        'Your plants are growing! Keep it up! 🌿',
        'Looking lush — wonderful progress! 🍃',
        'Your tea plants are thriving! 🍃',
        'Halfway to your full plantation! 🌿',
        'Almost there — the plants can feel it! 🍃',
        'One more push for free coffee! ☕',
        'Your plantation is glorious! ☕🌿',
      ],
    },

    // ── Event Overlay ───────────────────────────────────────────────────────
    event: {
      colleaguesJoined: 'colleagues joined',
      registerNow: 'Register Now →',
      close: 'Close',
    },

    // ── Exercise Overlay ────────────────────────────────────────────────────
    exerciseOv: {
      steps: 'Steps',
      completeToEarn: 'Complete to earn',
      startExercise: 'Start Exercise ▶',
      endExercise: 'End Exercise ■',
    },

    // ── Create Goal Overlay ─────────────────────────────────────────────────
    createGoal: {
      title: 'Create New Goal',
      subtitle: 'Set a personal wellness goal to track your progress.',
      seeChallenges: "🌿 See Today's Challenges",
      goalName: 'Goal Name',
      goalNamePlaceholder: 'e.g. Run 5 km every week',
      category: 'Category',
      target: 'Target',
      targetPlaceholder: 'e.g. 5 km per week',
      deadline: 'Deadline',
      saveGoal: 'Save Goal',
      cancel: 'Cancel',
      toastEnterName: 'Please enter a goal name 🌱',
      toastCreated: 'New goal created! 🎯',
      categories: [
        { value: 'Movement', label: 'Movement' },
        { value: 'Nutrition', label: 'Nutrition' },
        { value: 'Mindfulness', label: 'Mindfulness' },
        { value: 'Sleep', label: 'Sleep' },
        { value: 'Social', label: 'Social' },
        { value: 'Other', label: 'Other' },
      ],
    },

    // ── Background Settings Overlay ─────────────────────────────────────────
    bg: {
      title: 'Background',
      subtitle: "Personalise the app's look and feel.",
      brightness: 'Brightness',
      season: 'Season',
      resetDefault: '🔄 Reset to Default (Auto)',
      done: 'Done',
      toastReset: 'Background reset to automatic',
      timeOpts: [
        { val: 'auto', label: '🔄 Auto' },
        { val: 'dawn', label: '🌅 Dawn' },
        { val: 'morning', label: '🌱 Morning' },
        { val: 'afternoon', label: '☀️ Afternoon' },
        { val: 'evening', label: '🌸 Evening' },
        { val: 'night', label: '🌙 Night' },
      ],
      seasonOpts: [
        { val: 'auto', label: '🔄 Auto' },
        { val: 'winter', label: '❄️ Winter' },
        { val: 'spring', label: '🌸 Spring' },
        { val: 'summer', label: '🌿 Summer' },
        { val: 'fall', label: '🍂 Fall' },
      ],
    },

    // ── Edit Profile Overlay ────────────────────────────────────────────────
    editProfile: {
      title: 'Edit Profile',
      subtitle: 'Update your personal details.',
      fullName: 'Full Name',
      fullNamePlaceholder: 'Your full name',
      nickname: 'Nickname',
      nicknameHint: '(shown instead of your name if set)',
      nicknamePlaceholder: 'e.g. Alex, Hana-chan…',
      department: 'Department',
      deptPlaceholder: 'e.g. Product Development',
      email: 'Email',
      emailPlaceholder: 'your@company.com',
      role: 'Role / Job Title',
      rolePlaceholder: 'e.g. Senior Designer',
      saveChanges: 'Save Changes',
      cancel: 'Cancel',
      toastEnterName: 'Please enter your name 🌱',
      toastUpdated: 'Profile updated! ✓',
      toastUpdatedNick: 'Profile updated! Hello, {nickname}! 🌸',
    },

    // ── Notifications Overlay ───────────────────────────────────────────────
    notif: {
      title: 'Notifications',
      subtitle: 'Choose when Shiawase reaches out to you.',
      enableNotif: 'Enable Notifications',
      enableNotifSub: 'Master switch for all reminders',
      morningCheckin: 'Morning Check-in',
      morningCheckinSub: 'Daily reminder at 9:00 AM',
      lunchtimeWellness: 'Lunchtime Wellness Tip',
      lunchtimeWellnessSub: 'Quick activity nudge at 12:30 PM',
      eveningWinddown: 'Evening Wind-down',
      eveningWinddownSub: 'Mood log reminder at 6:00 PM',
      funFacts: 'Fun Facts & Daily Tips',
      funFactsSub: 'A small wellness insight each morning',
      challengeReminders: 'Challenge Reminders',
      challengeRemindersSub: "Nudge if today's challenge is unfinished",
      savePreferences: 'Save Preferences',
      cancel: 'Cancel',
      toastSaved: '✓ Saved! Daily tip: ',
    },

    // ── Privacy Overlay ─────────────────────────────────────────────────────
    privacy: {
      title: 'Privacy Settings',
      subtitle: 'Control how your data is used and shared.',
      anonMode: 'Anonymous Mode',
      anonModeSub: 'Hide your name in wellness rankings',
      teamData: 'Activity Data for Team Challenges',
      teamDataSub: 'Share steps & activity with your team',
      diaryVisibility: 'Mood Diary Visibility',
      diaryVisibilitySub: 'Keep diary entries private (only you can see)',
      shareCompany: 'Share Wellness Data with the Company',
      shareCompanySub: 'Allow anonymised, aggregated wellness trends to be shared with HR to help improve workplace wellbeing programmes. Your individual data is never identified.',
      dataSecure: '🔒 All data is stored securely and never sold to third parties.',
      saveSettings: 'Save Settings',
      cancel: 'Cancel',
      toastSaved: 'Privacy settings saved 🔒',
    },

    // ── Leaderboard Overlay ─────────────────────────────────────────────────
    leaderboard: {
      title: '🏆 Leaf Leaders',
      loadingRankings: 'Loading rankings…',
      noEntries: 'No entries yet this week. Be the first! 🌿',
      name: 'Name',
      thisWeek: '🍃 This Week',
      you: 'YOU',
      close: 'Close',
    },

    // ── All Logs Overlay ────────────────────────────────────────────────────
    allLogs: {
      title: '📖 Diary Logs',
      subtitle: 'All your mood entries, newest first',
      noEntries: 'No diary entries yet — log your first mood! 🌸',
      emotionalMapIncluded: '🗺️ Emotional map included',
      close: 'Close',
    },

    // ── Emotion Map Overlay ─────────────────────────────────────────────────
    emotionMap: {
      title: '🗺️ Emotional Map',
      subtitle: 'Tap a segment at the score you want to set',
      saveAddDiary: 'Save & Add to Diary 📖',
      cancel: 'Cancel',
      toastGreatMap: 'Great map! Now pick your overall mood and save 💚',
    },

    // ── Registration Overlay ────────────────────────────────────────────────
    reg: {
      titlePrefix: 'Register for',
      subtitle: 'Reserve your spot below.',
      fullName: 'Full Name',
      email: 'Email',
      department: 'Department',
      attendance: 'Attendance',
      confirmReg: 'Confirm Registration ✓',
      cancel: 'Cancel',
      toastSuccess: "You're registered! See you there 🎉 +50 🍃",
      departments: [
        { value: 'Product Development', label: 'Product Development' },
        { value: 'Engineering', label: 'Engineering' },
        { value: 'Design', label: 'Design' },
        { value: 'HR', label: 'HR' },
        { value: 'Finance', label: 'Finance' },
      ],
      attendanceOpts: [
        { value: 'In Person', label: 'In Person' },
        { value: 'Online (Zoom)', label: 'Online (Zoom)' },
      ],
    },

    // ── Mental Health Overlay ───────────────────────────────────────────────
    mentalHealth: {
      title: 'Mental Health Support',
      subtitle: 'Help is always available. You are not alone. 🌿',
      sosBanner: '🆘 In immediate danger?',
      sosCall: 'Call emergency services right away',
      sosNumbers: '110 · 119',
      sosLabels: 'Police · Fire & Ambulance',
      crisisTitle: 'Crisis Hotlines · 24 Hours',
      counselingTitle: 'Counseling & Consultation',
      onlineTitle: 'Online & Workplace Support',
      remember: 'Remember — asking for help is a sign of strength. 🌸',
      disclaimer: 'The resources listed here are for informational purposes only and do not constitute medical advice. If you are experiencing a mental health crisis or emergency, please contact a qualified healthcare professional or emergency services.',
      close: 'Close',
      tagCrisis: 'CRISIS',
      tagFree: 'FREE',
      tagEnglish: 'ENGLISH',
      // Hotline entries
      inochiTitle: 'Inochi no Denwa（いのちの電話）',
      inochiDesc: "Japan's main crisis lifeline. Available 24 hours, 365 days. Free of charge.",
      yorisoiTitle: 'Yorisoi Hotline（よりそいホットライン）',
      yorisoiDesc: '24-hour free support including suicide prevention. Multilingual support available (press 4 for English).',
      kokoroTitle: 'Kokoro no Health Soudan（こころの健康相談統一ダイヤル）',
      kokoroDesc: 'Ministry of Health mental health consultation line. Connects you to local mental health centres.',
      tellTitle: 'TELL Japan — English Lifeline',
      tellDesc: "Japan's leading English-language mental health support. Counseling, crisis line and therapy referrals.",
      befriendersTitle: 'Befrienders Japan',
      befriendersDesc: 'Emotional support via phone and chat for anyone in distress. Non-judgmental listening service.',
      eapTitle: 'Employee Assistance Programme (EAP)',
      eapDesc: 'Your company offers confidential counselling sessions. Contact HR or your manager to access up to 6 free sessions per year.',
      ncnpTitle: 'National Center of Neurology and Psychiatry',
      ncnpDesc: 'Mental health information, outpatient services, and specialist referrals across Japan.',
      jfapTitle: 'JFAP — Japan Foundation for the Advancement of Peace',
      jfapDesc: 'Trauma support, grief counseling, and workshops for individuals and organisations.',
    },

    // ── Tag labels (activity cards) ────────────────────────────────────────
    tagLabels: {
      movement: 'Movement', individual: 'Individual', team: 'Team', company: 'Company-wide',
      quick: 'Quick', breathing: 'Breathing', meditation: 'Meditation', social: 'Social',
      nutrition: 'Nutrition', sleep: 'Sleep', learning: 'Learning', creative: 'Creative',
      lounge: 'Wellness Lounge', desk: 'At Desk',
    },

    // ── Units ───────────────────────────────────────────────────────────────
    units: { min: 'min', steps: 'steps', days: 'days', glasses: 'glasses', sessions: 'sessions' },
    deadlinePrefix: 'Deadline: {date}',

    // ── Department labels ───────────────────────────────────────────────────
    deptLabels: {
      'Product Development': 'Product Development', 'Engineering': 'Engineering',
      'Design': 'Design', 'HR': 'HR', 'Finance': 'Finance',
      'Sales': 'Sales', 'Marketing': 'Marketing', 'Product': 'Product',
      'Operations': 'Operations', 'Legal': 'Legal',
    },

    // ── Challenge meta (from DB) ────────────────────────────────────────────
    challengeMeta: {
      water: { title: 'Drink 8 Glasses of Water', desc: 'Stay hydrated all day — log it when done!' },
      jog: { title: 'Go for a 20-min Jog', desc: 'Get outside for a run and feel the energy!' },
      meditation: { title: 'Join a Meditation Session', desc: 'Spend quiet time in the Wellness Lounge.' },
      veggies: { title: 'Boost Your Veggie Score', desc: 'Measure your score and eat more vegetables today.' },
      mountain: { title: 'Climb 10 Flights of Stairs', desc: 'Take the stairs instead of the elevator — 10 floors up and feel it!' },
    },

    // ── Goal definitions ────────────────────────────────────────────────────
    goalDefs: {
      activity_min: { name: 'Weekly 150min Activity', placeholder: 'Minutes of activity' },
      steps: { name: '1M Steps Challenge', badge: 'COMPANY CHALLENGE', placeholder: 'Number of steps' },
      veggie: { name: 'Boost Your Veggie Score', badge: 'WEEKLY CHALLENGE', deadline: 'Ends this Sunday · 🍃 30 leaves reward', placeholder: 'Days with veggies (e.g. 1)' },
      hydration: { name: 'Daily Hydration', badge: 'DAILY HABIT', deadline: 'Today · 🍃 10 leaves', placeholder: 'Glasses of water' },
      meditation: { name: 'Meditation Streak', badge: 'STREAK', deadline: 'This week · 🍃 20 leaves reward', placeholder: 'Number of sessions' },
    },

    // ── Emotion labels ──────────────────────────────────────────────────────
    emotions: {
      joy: 'Joy', calm: 'Calm', love: 'Love', surprise: 'Surprise',
      fear: 'Fear', sadness: 'Sadness', anger: 'Anger', disgust: 'Disgust',
    },

    // ── Fun facts ───────────────────────────────────────────────────────────
    funFacts: [
      '🌿 10 deep breaths can lower your heart rate by up to 10 bpm.',
      '💧 Drinking water first thing in the morning boosts your metabolism by ~30%.',
      '🚶 A 20-minute walk increases creative thinking by an average of 81%.',
      '🧘 Just 5 minutes of mindfulness a day can reduce anxiety by 30% over 8 weeks.',
      '🌸 Gratitude journaling for 2 weeks increases long-term happiness by 10%.',
      "😊 Smiling — even when you're not happy — reduces stress hormones by 23%.",
      '🌲 Spending 20 minutes in nature significantly lowers cortisol levels.',
      '😴 A 20-minute nap improves alertness and performance without grogginess.',
      '🥦 Vegetables rich in folate (spinach, broccoli) directly support brain health.',
      '🎵 Listening to music you love releases dopamine — the feel-good chemical.',
    ],

    // ── Exercise data ───────────────────────────────────────────────────────
    exercises: {
      'morning-walk': { title: 'The First Step of the Morning', sub: '10 min · Outdoors · Movement', desc: 'Take a 10-minute walk before starting your workday. Your first steps set the rhythm for your whole day.', full: 'Let fresh air power up your focus before your first meeting. Walking in the morning activates your body, clears mental fog, and signals to your brain that the day has begun with intention.', steps: ['Step outside before opening your laptop.', 'Walk at an easy pace for 10 minutes.', 'Leave your phone in your pocket — just observe.', 'Notice the light, sounds, and air around you.', 'Return and start your day with fresh energy.'] },
      'radio-taiso': { title: 'Radio Taiso Revival', sub: '3 min · With team · Movement', desc: 'Gather your team for 3 minutes of radio calisthenics and share a photo.', full: 'Revive the classic "your grandparents knew what they were doing" ritual. Radio taiso improves circulation, loosens joints, and creates a shared team moment.', steps: ['Gather your team in an open area.', 'Find a radio taiso track or video.', 'Follow the movements together for 3 minutes.', 'Take a group photo after!', 'Share in the team channel and collect your leaves.'] },
      'fuji-ascent': { title: 'Mount Fuji Ascent', sub: 'Ongoing · Company-wide · Movement', desc: 'The entire company collectively logs steps to virtually climb Mount Fuji (equivalent to ~21,000 flights of stairs).', full: "Mount Fuji stands at 3,776 meters — a symbol of Japan's endurance and beauty. Together, every step every colleague takes adds to our collective climb.", steps: ['Log your daily step count in the app.', 'Every 1,000 steps = one flight up the mountain.', 'Watch the company progress bar climb.', 'Cheer on colleagues who are leading the ascent.', 'Celebrate together when the company reaches the summit!'] },
      'stretch-quest': { title: 'Desk Stretch Quest', sub: '2 min · At desk · Movement', desc: "Complete a 2-minute guided desk stretch set and unlock today's stretch badge.", full: 'Your shoulders carry enough stress already — give them a 2-minute vacation. This guided stretch targets the neck, shoulders, and wrists.', steps: ['Sit up straight and push your chair back slightly.', 'Neck rolls: 5 slow circles each direction.', 'Shoulder rolls: 5 forward, 5 backward.', 'Wrist stretch: extend arm, gently pull fingers back — hold 10s each side.', 'Deep breath in — exhale and release. Badge unlocked!'] },
      'walking-meeting': { title: 'Walking Meeting', sub: '20–30 min · Outdoors · Movement', desc: 'Hold your next team sync on foot instead of in a conference room.', full: 'Research shows walking meetings boost creative output by 60%. Walking side-by-side changes the dynamic: less hierarchy, more open thinking.', steps: ['Propose a walking format for your next team sync.', 'Choose a route near your office.', 'Brief everyone: phones away, focus on the discussion.', 'Walk and talk for 20–30 minutes.', 'Log it in the app when you return.'] },
      'team-silence': { title: 'Team Silence', sub: '5 min · With team · Meditation', desc: 'Your entire team shares 5 minutes of quiet together — no screens, no talking, just breathing and resetting.', full: 'Silence shared is twice as powerful. Stepping away from screens together creates a collective reset.', steps: ['Agree on a 5-minute silence window with your team.', 'Everyone puts down their devices.', 'Sit comfortably and breathe naturally.', 'If thoughts arise, gently return to your breath.', 'Reconnect with a smile when the 5 minutes end.'] },
      'full-moon-pause': { title: 'Full Moon Pause', sub: '10 min · Company-wide · Meditation', desc: 'On each full moon, the whole company pauses for a 10-minute guided evening meditation.', full: 'Once a month, find your calm under the same sky as every colleague across the company.', steps: ["Check the app for this month's full moon date.", 'At the designated time, find a quiet spot.', 'Join the live guided meditation via the app.', 'Sit comfortably and follow the voice guidance.', 'Log your completion and earn your moon badge.'] },
      'omoiyari-note': { title: 'Omoiyari Note', sub: '3 min · Anywhere · Social', desc: "Send a short message of thanks or encouragement to a colleague today. Two sentences. That's all it takes.", full: '"Omoiyari" (思いやり) means considerate empathy — caring for others before being asked.', steps: ['Think of one colleague who helped or inspired you recently.', 'Open a message — email, Teams, or a handwritten note.', 'Write 2 sentences: what they did and how it made you feel.', 'Send it without overthinking.', 'Log your act of omoiyari in the app.'] },
      'lunch-roulette': { title: 'Cross-Team Lunch Roulette', sub: '30 min · Cafeteria · Social', desc: 'Get randomly matched with someone from another department for lunch or coffee.', full: 'One conversation, one new perspective. Discover what your company looks like from a completely different floor.', steps: ["Sign up in the app to join this week's Lunch Roulette.", 'Get your random match notification.', 'Reach out to schedule a 30-min lunch or coffee.', 'Talk about anything — no work agenda required.', 'Log your meet-up and earn your leaves.'] },
      'gratitude-day': { title: 'Gratitude Day', sub: 'All day · Company-wide · Social', desc: 'For one day, the entire company contributes to a digital appreciation wall.', full: 'Watch the wall fill up with collective gratitude. Companies with strong appreciation cultures have 31% lower turnover.', steps: ['Open the company appreciation wall in the app.', 'Think of a colleague who made a difference recently.', "Write their name and one specific reason you're grateful.", 'Post it to the wall — publicly or anonymously.', "Read others' messages and let the gratitude flow back to you."] },
      'water-rhythm': { title: 'Water Rhythm', sub: 'All day · Anywhere · Nutrition', desc: 'Log 8 glasses of water throughout your workday.', full: 'Set a reminder for every hour and watch the difference. Even mild dehydration causes measurable drops in concentration and mood.', steps: ['Set an hourly reminder on your phone.', 'Keep a water bottle visible on your desk.', 'Drink one full glass each hour.', 'Log each glass in the app as you go.', 'Complete all 8 glasses before you close your laptop.'] },
      'shun-week': { title: 'Shun Week 旬ウィーク', sub: '1 week · Company-wide · Nutrition', desc: 'Eat one seasonal food each day for a week and log what you discovered.', full: 'Japan celebrates 旬 (shun) — ingredients at their seasonal peak, when they are most nutritious and most delicious.', steps: ['Check the seasonal food guide in the app for this week.', 'Each day, choose and eat one shun ingredient.', 'Log the food and a quick note — taste, texture, discovery.', "Share a photo in the company channel if you'd like.", 'Complete all 7 days to earn the full Shun badge.'] },
      'team-veggie-check': { title: 'Afternoon Vegetable Check', sub: '5 min · Wellness Lounge · Nutrition', desc: "Your entire team checks their vegetable score at the Wellness Lounge. Whoever improves most by week's end wins!", full: 'Non-invasive spectroscopy measures your carotenoid levels — a reliable proxy for vegetable consumption.', steps: ['Head to the Wellness Lounge (2nd floor) with your team.', 'Queue up at the Veggie Score station.', 'Place your palm on the sensor and wait 30 seconds.', 'Log your score in the app.', 'Check back at the end of the week to see who improved most.'] },
      'oyasumi-countdown': { title: 'Oyasumi Countdown', sub: 'Evening · At home · Sleep', desc: 'Set a bedtime target and log when you actually turn off the lights.', full: '"Oyasumi nasai" isn\'t just a goodnight — it\'s a commitment to your tomorrow self.', steps: ['Set your target bedtime in the app.', 'One hour before: put devices on silent, dim the lights.', 'Wind down with a calm activity — reading, stretching, tea.', 'When you get into bed, log your actual time in the app.', 'Do this for 7 nights to see your sleep pattern emerge.'] },
      'dream-team': { title: 'Dream Team', sub: '5 nights · Team · Sleep', desc: 'Can your entire team average 7+ hours of sleep for five consecutive work nights?', full: 'When the whole team sleeps well, creative thinking, empathy, and decision-making all improve. Sleep is the ultimate team performance tool.', steps: ['Opt your team into the Dream Team challenge.', 'Each night, log your sleep duration in the app.', "The app shows your team's anonymous average each morning.", 'Support each other — no late-night pings allowed this week!', 'Hit the 7-hour average for 5 nights to unlock the badge.'] },
      'golden-sleep-week': { title: 'Golden Sleep Week', sub: '1 week · Company-wide · Sleep', desc: 'Everyone tracks sleep for a full week. See aggregated company sleep data.', full: "During this company-wide campaign, discover how rest fuels our collective energy. Anonymous data shows the company's sleep patterns.", steps: ['Opt in to Golden Sleep Week via the app.', 'Each night for 7 days, log your sleep and wake time.', 'Check the anonymous company sleep dashboard each morning.', 'Aim to contribute to the company-wide 7-hour average.', 'Complete all 7 nights to earn your Golden Sleep badge.'] },
      'brain-boost': { title: 'Five-Minute Brain Boost', sub: '5 min · Anywhere · Learning', desc: 'Spend 5 minutes learning something completely new — a word, a fact, a skill tip.', full: 'Small curiosity, compounding returns. Each micro-learning moment builds new neural pathways and keeps the brain agile.', steps: ['Set a 5-minute timer.', 'Choose a topic you know nothing about.', 'Absorb with full attention: no multitasking.', 'Write one sentence summarising what you learned.', 'Log it in the app and keep the curiosity going.'] },
      'knowledge-swap': { title: 'Knowledge Swap', sub: '12 min · With team · Learning', desc: 'Every team member teaches the group one thing in 2 minutes.', full: 'Six people, twelve minutes, six new ideas. Collective wisdom grows fastest when shared freely.', steps: ['Schedule a 15-minute Knowledge Swap session with your team.', 'Each person prepares one 2-minute thing to share.', 'Go around the room — no interruptions, full attention.', "End with one \"wow, I didn't know that!\" moment from each person.", 'Log the session and collect your leaves.'] },
      'kaizen-corner': { title: 'Kaizen Corner', sub: 'Monthly · Company-wide · Learning', desc: 'Submit one small improvement idea for the workplace, a process, or team life.', full: 'Small changes, big impact — the kaizen (改善) spirit lives here.', steps: ['Reflect on one thing that could work better.', 'Submit your improvement idea via the Kaizen Corner in the app.', 'Ideas are reviewed by the wellness team monthly.', 'The best ideas are put to a company vote.', 'Winning ideas get implemented — and their authors recognized!'] },
      'box-breath': { title: 'Box Breathing', sub: '5 min · At desk · Breathing', desc: 'Used by Navy SEALs to stay calm under pressure. In for 4, hold, out for 4, hold — repeat.', full: 'Box breathing balances your CO₂ and O₂ levels, creating a calm, focused state.', steps: ['Exhale all air slowly for 4 counts.', 'Hold empty for 4 counts.', 'Inhale through nose for 4 counts.', 'Hold full for 4 counts.', 'Repeat 4 times.'] },
      '478': { title: '4-7-8 Breathing', sub: '5 min · At desk · Breathing', desc: 'A calming breathing technique to reduce anxiety instantly — in for 4, hold 7, exhale 8.', full: 'The 4-7-8 method acts as a natural tranquilizer for the nervous system.', steps: ['Sit comfortably and close your eyes.', 'Breathe in through nose for 4 seconds.', 'Hold your breath for 7 seconds.', 'Exhale completely through mouth for 8 seconds.', 'Repeat 3–4 cycles.'] },
      'mindful': { title: 'Guided Mindfulness', sub: '10 min · Quiet space · Meditation', desc: 'A simple 10-minute mindfulness session to center yourself during the workday.', full: 'Mindfulness meditation reduces rumination, lowers cortisol, and improves focus.', steps: ['Find a quiet spot and sit comfortably.', 'Close your eyes and take 3 deep breaths.', 'Focus on the sensation of breathing.', 'When thoughts arise, gently return to breath.', 'Slowly open eyes after 10 minutes.'] },
      'stretch': { title: 'Desk Stretch Routine', sub: '5 min · At desk · Movement', desc: '5-minute stretch for neck, shoulders and back — no mat or space needed.', full: 'Long periods of sitting cause muscle tension and poor circulation.', steps: ['Neck rolls: 5 slow circles each direction.', 'Shoulder shrugs: hold 5s, release — repeat 5×.', 'Chest opener: clasp hands behind back and lift.', 'Seated forward fold: lean over your thighs.', 'Wrist stretches: extend arm, pull fingers back.'] },
      'walk': { title: 'Take a Walk', sub: '10–15 min · Outdoors · Movement', desc: 'Step outside for 10 minutes. Fresh air and gentle movement boost mood and energy.', full: 'Walking is one of the most effective and accessible forms of exercise.', steps: ['Set a 10-minute timer.', 'Leave your screen behind.', 'Walk at an easy, comfortable pace.', 'Notice 5 things you see, 3 sounds you hear.', 'Return feeling refreshed!'] },
      'water': { title: 'Hydration Check', sub: '1 min · Anywhere · Quick', desc: 'Drink a full glass of water. Dehydration is a hidden cause of fatigue and poor focus.', full: 'Even mild dehydration (1–2%) causes significant drops in concentration and mood.', steps: ['Get up from your desk.', 'Pour yourself a full glass of water.', 'Drink it slowly and mindfully.', 'Notice how it refreshes you.'] },
      'doodle': { title: 'Mindful Doodling', sub: '5 min · At desk · Creative', desc: 'Grab a pen and doodle freely for 5 minutes. No artistic skill needed — just create!', full: 'Doodling is a proven stress reliever that activates the creative brain.', steps: ['Grab any paper and pen.', 'Set a 5-minute timer.', 'Draw freely — shapes, patterns, anything!', "Don't judge the doodles, just flow.", 'Notice how your mind feels after.'] },
      'gratitude': { title: '3 Gratitudes', sub: '3 min · Anywhere · Creative', desc: "Write three things you're grateful for today. Rewires the brain toward positivity.", full: 'Regular gratitude practice increases happiness by up to 25%.', steps: ['Open your notes app or grab paper.', 'Think of 3 specific things you appreciate today.', 'Write each one with a sentence of detail.', 'Read them back to yourself.', 'Carry this feeling through your day.'] },
      'veggie': { title: 'Veggie Level Scan', sub: '5 min · Wellness Lounge · Tech', desc: 'Use the Wellness Lounge scanner to check your vegetable micronutrient score.', full: 'The Veggie Scanner uses non-invasive spectroscopy to estimate your carotenoid levels.', steps: ['Head to the Wellness Lounge (2nd floor).', 'Approach the Veggie Score station.', 'Place your palm on the sensor.', 'Wait 30 seconds for your score.', 'Log your result in the app.'] },
      'aroma': { title: 'Mood Aromatherapy', sub: '10 min · Wellness Lounge · Tech', desc: 'Choose an aroma blend matched to your mood at the Wellness Lounge aroma station.', full: 'Aromatherapy has documented effects on mood and stress.', steps: ['Visit the Wellness Lounge (2nd floor).', 'Select your current mood on the screen.', 'The system recommends a blend for you.', 'Sit in the aroma pod for 10 minutes.', 'Return to your desk feeling refreshed!'] },
    },
  },

  // ═══════════════════════════════════════════════════════════════════════════
  // JAPANESE
  // ═══════════════════════════════════════════════════════════════════════════
  ja: {
    // ── Navigation ──────────────────────────────────────────────────────────
    nav: { home: 'ホーム', track: '記録', goals: '目標', activities: 'アクティビティ', profile: 'プロフィール' },

    // ── Layout ──────────────────────────────────────────────────────────────
    layout: { loading: '🌿 読み込み中...' },

    // ── Login ───────────────────────────────────────────────────────────────
    login: {
      title: 'Shiawase',
      subtitle: '仕事の日々にウェルネスを',
      signIn: 'ログイン',
      signUp: '新規登録',
      createAccount: 'アカウント作成',
      fullName: '氏名',
      email: 'メールアドレス',
      password: 'パスワード',
      namePlaceholder: 'お名前',
      emailPlaceholder: 'you@company.com',
      passwordPlaceholder: '6文字以上',
      pleaseWait: 'お待ちください…',
      noAccount: 'アカウントをお持ちでない方',
      haveAccount: 'すでにアカウントをお持ちの方',
      signUpLink: '新規登録',
      signInLink: 'ログイン',
      toastEmailPass: 'メールアドレスとパスワードを入力してください 🌱',
      toastMinChars: 'パスワードは6文字以上必要です',
      toastCreated: 'アカウントが作成されました！確認メールをご確認ください ✓',
      toastWelcome: 'おかえりなさい！🌿',
    },

    // ── Home ────────────────────────────────────────────────────────────────
    home: {
      welcomeBack: 'おかえりなさい、',
      tapMood: 'タップして気分を記録 →',
      upcomingEvents: '今後のイベント',
      registered: '登録済み',
      recommendedForYou: 'あなたへのおすすめ',
      timeToMove: '🚶 体を動かしませんか？',
      timeToMoveDesc: '前回のアクティビティからしばらく経ちました。少し歩くだけでも効果があります！',
      exploreActivities: 'アクティビティを探す',
      timeMessages: {
        dawn: { emoji: '🌅', msg: 'おはようございます！🌸', sub: '穏やかな夜明けです。気分はいかがですか？' },
        morning: { emoji: '🌿', msg: 'おはようございます！🌱', sub: '意図を持って一日を始めましょう。' },
        afternoon: { emoji: '🌻', msg: 'こんにちは！☀️', sub: '午後も元気にお過ごしですか？' },
        evening: { emoji: '🌸', msg: 'こんばんは！🌙', sub: 'ゆっくり休みましょう。今日はいかがでしたか？' },
        night: { emoji: '🦉', msg: 'まだ起きていますか？🌙', sub: '休息も大切です。今の気分はいかがですか？' },
      },
    },

    // ── Track ────────────────────────────────────────────────────────────────
    track: {
      title: 'ウェルネス記録',
      subtitle: '継続は力なり。',
      leafLeaders: '🏆 リーフランキング',
      yourStats: 'あなたの統計',
      thisWeek: '今週',
      minutesActive: 'アクティブ時間（分）',
      leavesEarned: '獲得リーフ',
      totalCollected: '合計',
      activities: 'アクティビティ',
      loggedTotal: '記録合計',
      moodLogs: '気分記録',
      diaryEntries: '日記エントリ',
      activityMins: 'アクティビティ（分） · 過去7日間',
      noActivity: '今週はまだアクティビティがありません。今日から始めましょう！🌿',
      wheelOfEmotions: '感情の輪',
      wheelCaption: 'エモーショナルマップを記録して平均を確認しましょう',
      wheelCaptionAvg: '{count}件のエモーショナルマップの平均',
      seeAllLogs: '📖 すべてのログを見る',
      recentActivity: '最近のアクティビティ',
      addNewData: '＋ 新しいデータを追加',
      activity: 'アクティビティ',
      moodStress: '気分とストレス',
      activityType: 'アクティビティの種類',
      duration: '時間（分）',
      minutes: '分',
      notesOptional: 'メモ（任意）',
      howFeeling: '気分はいかがですか？',
      saveEntry: '保存',
      saving: '保存中…',
      currentMood: '現在の気分',
      stressLevel: 'ストレスレベル（1〜10）',
      whatsOnMind: '今、何を考えていますか？',
      toastActivityLogged: '{type}を記録しました！+5 🍃',
      toastWellnessSaved: 'ウェルネスエントリを保存しました！+5 🍃',
      dayLabels: ['月', '火', '水', '木', '金', '土', '日'],
      activityTypes: [
        { value: 'Walking', label: 'ウォーキング' },
        { value: 'Running', label: 'ランニング' },
        { value: 'Yoga', label: 'ヨガ' },
        { value: 'Cycling', label: 'サイクリング' },
        { value: 'Meditation', label: '瞑想' },
        { value: 'Stretching', label: 'ストレッチ' },
        { value: 'Swimming', label: '水泳' },
        { value: 'Strength Training', label: '筋トレ' },
        { value: 'Other', label: 'その他' },
      ],
      moodOpts: [
        { emoji: '😄', label: '最高' },
        { emoji: '😊', label: '良い' },
        { emoji: '😐', label: '普通' },
        { emoji: '😔', label: '低い' },
        { emoji: '😢', label: '悲しい' },
      ],
    },

    // ── Goals ────────────────────────────────────────────────────────────────
    goals: {
      title: 'あなたの目標',
      subtitle: '個人とチームのチャレンジ。',
      challengeForToday: '今日のチャレンジ',
      markComplete: '完了にする ✓',
      completed: '✓ 完了！',
      addEntry: '+ エントリ追加',
      save: '保存',
      cancel: 'キャンセル',
      justStarted: '開始したばかり',
      noDeadline: '期限未設定',
      createNewGoal: '+ 新しい目標を作成',
      toastComplete: 'チャレンジ完了！お疲れ様でした 🌿',
      toastValidNum: '有効な数値を入力してください',
      toastAdded: '{value} {unit}を追加しました！この調子 🍃',
      target: '目標: {target} {unit}',
    },

    // ── Activities ──────────────────────────────────────────────────────────
    activities: {
      title: 'アクティビティ',
      subtitle: 'ウェルビーイングのためのクイックアクティビティ — 各アクティビティで🍃リーフを獲得！',
      filters: [
        { id: 'all', label: '🌿 すべて' },
        { id: 'individual', label: '👤 個人' },
        { id: 'team', label: '👥 チーム' },
        { id: 'company', label: '🏢 全社' },
        { id: 'quick', label: '⚡ クイック（5分未満）' },
        { id: 'movement', label: '🚶 運動' },
        { id: 'breathing', label: '🌬️ 呼吸' },
        { id: 'meditation', label: '🧘 瞑想' },
        { id: 'social', label: '🤝 交流' },
        { id: 'nutrition', label: '🥗 栄養' },
        { id: 'sleep', label: '😴 睡眠' },
        { id: 'learning', label: '📚 学習' },
        { id: 'creative', label: '🎨 クリエイティブ' },
        { id: 'lounge', label: '🌿 ウェルネスラウンジ' },
        { id: 'desk', label: '🖥️ デスクで' },
      ],
    },

    // ── Profile ─────────────────────────────────────────────────────────────
    profile: {
      editProfile: 'プロフィール編集',
      leavesCollected: '獲得リーフ',
      viewPlantation: '農園を見る →',
      controlMode: '管理モード',
      background: '背景',
      notifications: '通知',
      privacySettings: 'プライバシー設定',
      connectedApps: '連携アプリ',
      mentalHealthSupport: 'メンタルヘルスサポート',
      resourcesSupport: '日本のリソースとサポート',
      hotlinesDesc: 'ホットライン、カウンセリング、SOSサービス',
      logOut: 'ログアウト',
      language: '言語',
    },

    // ── Mood Overlay ────────────────────────────────────────────────────────
    mood: {
      title: '今の気分は？',
      subtitle: 'あなたの気持ちは大切です。少しひと息つきましょう。',
      emotionalMap: '🗺️ エモーショナルマップ',
      tellMore: 'もう少し教えてください（任意）',
      placeholder: '今日、何を考えていますか？',
      addToDiary: '日記に追加 📖',
      toastPick: '気分を選んでください 💚',
      toastLogged: '{emoji} 気分を記録しました — 日記に追加されました！',
      moodOpts: [
        { emoji: '😄', label: '絶好調' },
        { emoji: '😊', label: '好調' },
        { emoji: '😐', label: '普通' },
        { emoji: '😔', label: '不調' },
        { emoji: '😢', label: '悲しい' },
        { emoji: '😤', label: 'ストレス' },
      ],
    },

    // ── Challenge Overlay ───────────────────────────────────────────────────
    challenge: {
      title: '今日のチャレンジ',
      subtitle: '1つ選んで完了し、リーフを獲得しましょう！',
      loginBonus: '🍃 アプリを開いただけで+5リーフ！',
      acceptChallenge: 'チャレンジを受ける 🍃',
      maybeLater: 'また後で',
      toastPick: 'チャレンジを選んでください！🌿',
      toastAccepted: 'チャレンジ受諾！+{leaves} 🍃リーフ。頑張って！',
      subs: {
        water: '小 · いつでも · 10秒で記録',
        jog: '中 · 屋外 · 20分',
        meditation: '中 · ウェルネスラウンジ',
        veggies: '週間 · ウェルネスラウンジで測定',
        mountain: '中 · 階段を使う · 10階分',
      },
    },

    // ── Plantation Overlay ──────────────────────────────────────────────────
    plantation: {
      title: '🌿 あなたの農園',
      leavesCollected: '獲得リーフ',
      freeCoffee: '無料コーヒーが待っています！',
      freeCoffeeDesc: '十分なリーフが貯まりました。オフィスのカフェテリアで無料のコーヒーまたはお茶と交換できます。🎉',
      getCoffee: '☕ コーヒーをもらう',
      backToApp: 'アプリに戻る',
      msgs: [
        '種が目覚め始めています！🌱',
        '小さな芽が出てきました！🌱',
        '植物が育っています！この調子！🌿',
        'いい感じです — 素晴らしい進捗！🍃',
        'お茶の木が元気に育っています！🍃',
        '農園の半分まで来ました！🌿',
        'もう少し — 植物も感じています！🍃',
        'あと少しで無料コーヒー！☕',
        'あなたの農園は素晴らしい！☕🌿',
      ],
    },

    // ── Event Overlay ───────────────────────────────────────────────────────
    event: {
      colleaguesJoined: '人の同僚が参加',
      registerNow: '今すぐ登録 →',
      close: '閉じる',
    },

    // ── Exercise Overlay ────────────────────────────────────────────────────
    exerciseOv: {
      steps: 'ステップ',
      completeToEarn: '完了で獲得',
      startExercise: 'エクササイズ開始 ▶',
      endExercise: 'エクササイズ終了 ■',
    },

    // ── Create Goal Overlay ─────────────────────────────────────────────────
    createGoal: {
      title: '新しい目標を作成',
      subtitle: 'ウェルネスの目標を設定して進捗を追跡しましょう。',
      seeChallenges: '🌿 今日のチャレンジを見る',
      goalName: '目標名',
      goalNamePlaceholder: '例：毎週5km走る',
      category: 'カテゴリー',
      target: '目標値',
      targetPlaceholder: '例：週5km',
      deadline: '期限',
      saveGoal: '目標を保存',
      cancel: 'キャンセル',
      toastEnterName: '目標名を入力してください 🌱',
      toastCreated: '新しい目標が作成されました！🎯',
      categories: [
        { value: 'Movement', label: '運動' },
        { value: 'Nutrition', label: '栄養' },
        { value: 'Mindfulness', label: 'マインドフルネス' },
        { value: 'Sleep', label: '睡眠' },
        { value: 'Social', label: '交流' },
        { value: 'Other', label: 'その他' },
      ],
    },

    // ── Background Settings Overlay ─────────────────────────────────────────
    bg: {
      title: '背景',
      subtitle: 'アプリの見た目をカスタマイズ。',
      brightness: '明るさ',
      season: '季節',
      resetDefault: '🔄 デフォルトに戻す（自動）',
      done: '完了',
      toastReset: '背景を自動に戻しました',
      timeOpts: [
        { val: 'auto', label: '🔄 自動' },
        { val: 'dawn', label: '🌅 夜明け' },
        { val: 'morning', label: '🌱 朝' },
        { val: 'afternoon', label: '☀️ 午後' },
        { val: 'evening', label: '🌸 夕方' },
        { val: 'night', label: '🌙 夜' },
      ],
      seasonOpts: [
        { val: 'auto', label: '🔄 自動' },
        { val: 'winter', label: '❄️ 冬' },
        { val: 'spring', label: '🌸 春' },
        { val: 'summer', label: '🌿 夏' },
        { val: 'fall', label: '🍂 秋' },
      ],
    },

    // ── Edit Profile Overlay ────────────────────────────────────────────────
    editProfile: {
      title: 'プロフィール編集',
      subtitle: '個人情報を更新しましょう。',
      fullName: '氏名',
      fullNamePlaceholder: 'フルネーム',
      nickname: 'ニックネーム',
      nicknameHint: '（設定すると名前の代わりに表示されます）',
      nicknamePlaceholder: '例：アレックス、花ちゃん…',
      department: '部署',
      deptPlaceholder: '例：プロダクト開発',
      email: 'メールアドレス',
      emailPlaceholder: 'your@company.com',
      role: '役職',
      rolePlaceholder: '例：シニアデザイナー',
      saveChanges: '変更を保存',
      cancel: 'キャンセル',
      toastEnterName: '名前を入力してください 🌱',
      toastUpdated: 'プロフィールを更新しました！✓',
      toastUpdatedNick: 'プロフィールを更新しました！こんにちは、{nickname}さん！🌸',
    },

    // ── Notifications Overlay ───────────────────────────────────────────────
    notif: {
      title: '通知',
      subtitle: 'Shiawaseからの通知タイミングを選択します。',
      enableNotif: '通知を有効にする',
      enableNotifSub: 'すべてのリマインダーのマスタースイッチ',
      morningCheckin: '朝のチェックイン',
      morningCheckinSub: '毎朝9:00のリマインダー',
      lunchtimeWellness: 'ランチタイムウェルネスヒント',
      lunchtimeWellnessSub: '12:30のアクティビティ通知',
      eveningWinddown: '夕方のリラックスタイム',
      eveningWinddownSub: '18:00の気分記録リマインダー',
      funFacts: '豆知識とデイリーヒント',
      funFactsSub: '毎朝の小さなウェルネスの知恵',
      challengeReminders: 'チャレンジリマインダー',
      challengeRemindersSub: '今日のチャレンジが未完了の場合に通知',
      savePreferences: '設定を保存',
      cancel: 'キャンセル',
      toastSaved: '✓ 保存しました！今日のヒント：',
    },

    // ── Privacy Overlay ─────────────────────────────────────────────────────
    privacy: {
      title: 'プライバシー設定',
      subtitle: 'データの使用と共有を管理します。',
      anonMode: '匿名モード',
      anonModeSub: 'ウェルネスランキングで名前を非表示にする',
      teamData: 'チームチャレンジのアクティビティデータ',
      teamDataSub: '歩数とアクティビティをチームと共有する',
      diaryVisibility: '気分日記の公開範囲',
      diaryVisibilitySub: '日記エントリを非公開にする（自分だけ閲覧可能）',
      shareCompany: 'ウェルネスデータを会社と共有',
      shareCompanySub: '匿名化・集計されたウェルネスの傾向をHRと共有し、職場のウェルビーイングプログラムの改善に役立てることを許可します。個人データは特定されません。',
      dataSecure: '🔒 すべてのデータは安全に保存され、第三者に販売されることはありません。',
      saveSettings: '設定を保存',
      cancel: 'キャンセル',
      toastSaved: 'プライバシー設定を保存しました 🔒',
    },

    // ── Leaderboard Overlay ─────────────────────────────────────────────────
    leaderboard: {
      title: '🏆 リーフランキング',
      loadingRankings: 'ランキング読み込み中…',
      noEntries: '今週はまだエントリがありません。最初になりましょう！🌿',
      name: '名前',
      thisWeek: '🍃 今週',
      you: 'あなた',
      close: '閉じる',
    },

    // ── All Logs Overlay ────────────────────────────────────────────────────
    allLogs: {
      title: '📖 日記ログ',
      subtitle: 'すべての気分エントリ、新しい順',
      noEntries: 'まだ日記エントリがありません — 最初の気分を記録しましょう！🌸',
      emotionalMapIncluded: '🗺️ エモーショナルマップ付き',
      close: '閉じる',
    },

    // ── Emotion Map Overlay ─────────────────────────────────────────────────
    emotionMap: {
      title: '🗺️ エモーショナルマップ',
      subtitle: '設定したいスコアのセグメントをタップ',
      saveAddDiary: '保存して日記に追加 📖',
      cancel: 'キャンセル',
      toastGreatMap: '素晴らしいマップ！全体的な気分を選んで保存しましょう 💚',
    },

    // ── Registration Overlay ────────────────────────────────────────────────
    reg: {
      titlePrefix: '登録：',
      subtitle: '以下で参加枠を予約してください。',
      fullName: '氏名',
      email: 'メールアドレス',
      department: '部署',
      attendance: '参加方法',
      confirmReg: '登録を確定 ✓',
      cancel: 'キャンセル',
      toastSuccess: '登録完了！お会いできるのを楽しみにしています 🎉 +50 🍃',
      departments: [
        { value: 'Product Development', label: 'プロダクト開発' },
        { value: 'Engineering', label: 'エンジニアリング' },
        { value: 'Design', label: 'デザイン' },
        { value: 'HR', label: '人事' },
        { value: 'Finance', label: '経理' },
      ],
      attendanceOpts: [
        { value: 'In Person', label: '対面' },
        { value: 'Online (Zoom)', label: 'オンライン（Zoom）' },
      ],
    },

    // ── Mental Health Overlay ───────────────────────────────────────────────
    mentalHealth: {
      title: 'メンタルヘルスサポート',
      subtitle: '助けはいつでもあります。あなたは一人ではありません。🌿',
      sosBanner: '🆘 緊急の危険がある場合',
      sosCall: 'すぐに緊急通報してください',
      sosNumbers: '110 · 119',
      sosLabels: '警察 · 消防・救急',
      crisisTitle: '危機対応ホットライン · 24時間',
      counselingTitle: 'カウンセリング・相談',
      onlineTitle: 'オンライン・職場サポート',
      remember: '助けを求めることは強さの証です。🌸',
      disclaimer: 'ここに記載されているリソースは情報提供のみを目的としており、医療アドバイスではありません。メンタルヘルスの危機や緊急事態の場合は、資格のある医療専門家または緊急サービスにご連絡ください。',
      close: '閉じる',
      tagCrisis: '危機',
      tagFree: '無料',
      tagEnglish: '英語',
      inochiTitle: 'いのちの電話',
      inochiDesc: '日本の主要な危機対応ライフライン。24時間365日対応。無料。',
      yorisoiTitle: 'よりそいホットライン',
      yorisoiDesc: '自殺予防を含む24時間無料サポート。多言語対応あり（英語は4番）。',
      kokoroTitle: 'こころの健康相談統一ダイヤル',
      kokoroDesc: '厚生労働省のメンタルヘルス相談窓口。地域の精神保健センターにつながります。',
      tellTitle: 'TELL Japan — 英語ライフライン',
      tellDesc: '日本最大の英語メンタルヘルスサポート。カウンセリング、危機対応、セラピー紹介。',
      befriendersTitle: 'ビフレンダーズ東京',
      befriendersDesc: '悩みを抱える方への電話・チャットでの傾聴サポート。',
      eapTitle: '従業員支援プログラム（EAP）',
      eapDesc: '会社が提供する機密カウンセリングセッション。HRまたは上司に連絡して、年間最大6回の無料セッションを利用できます。',
      ncnpTitle: '国立精神・神経医療研究センター',
      ncnpDesc: 'メンタルヘルス情報、外来サービス、全国の専門医紹介。',
      jfapTitle: 'JFAP — 日本平和推進協会',
      jfapDesc: 'トラウマサポート、グリーフカウンセリング、個人・組織向けワークショップ。',
    },

    // ── Tag labels (activity cards) ────────────────────────────────────────
    tagLabels: {
      movement: '運動', individual: '個人', team: 'チーム', company: '全社',
      quick: 'クイック', breathing: '呼吸', meditation: '瞑想', social: '交流',
      nutrition: '栄養', sleep: '睡眠', learning: '学習', creative: 'クリエイティブ',
      lounge: 'ウェルネスラウンジ', desk: 'デスクで',
    },

    // ── Units ───────────────────────────────────────────────────────────────
    units: { min: '分', steps: '歩', days: '日', glasses: '杯', sessions: '回' },
    deadlinePrefix: '期限: {date}',

    // ── Department labels ───────────────────────────────────────────────────
    deptLabels: {
      'Product Development': 'プロダクト開発', 'Engineering': 'エンジニアリング',
      'Design': 'デザイン', 'HR': '人事', 'Finance': '経理',
      'Sales': '営業', 'Marketing': 'マーケティング', 'Product': 'プロダクト',
      'Operations': 'オペレーション', 'Legal': '法務',
    },

    // ── Challenge meta (from DB) ────────────────────────────────────────────
    challengeMeta: {
      water: { title: '水を8杯飲む', desc: '一日中水分補給を心がけましょう！' },
      jog: { title: '20分ジョギング', desc: '外に出てランニングでエネルギーチャージ！' },
      meditation: { title: '瞑想セッションに参加', desc: 'ウェルネスラウンジで静かな時間を過ごしましょう。' },
      veggies: { title: '野菜スコアアップ', desc: 'スコアを測定して、今日はもっと野菜を食べましょう。' },
      mountain: { title: '階段10階分を登る', desc: 'エレベーターの代わりに階段を使いましょう — 10階分登って達成感を味わおう！' },
    },

    // ── Goal definitions ────────────────────────────────────────────────────
    goalDefs: {
      activity_min: { name: '週150分アクティビティ', placeholder: 'アクティビティの分数' },
      steps: { name: '100万歩チャレンジ', badge: '全社チャレンジ', placeholder: '歩数' },
      veggie: { name: '野菜スコアアップ', badge: 'ウィークリーチャレンジ', deadline: '今週日曜日まで · 🍃 30リーフ報酬', placeholder: '野菜を食べた日数（例：1）' },
      hydration: { name: '毎日の水分補給', badge: 'デイリー習慣', deadline: '今日 · 🍃 10リーフ', placeholder: '水のグラス数' },
      meditation: { name: '瞑想ストリーク', badge: 'ストリーク', deadline: '今週 · 🍃 20リーフ報酬', placeholder: 'セッション数' },
    },

    // ── Emotion labels ──────────────────────────────────────────────────────
    emotions: {
      joy: '喜び', calm: '穏やか', love: '愛', surprise: '驚き',
      fear: '恐れ', sadness: '悲しみ', anger: '怒り', disgust: '嫌悪',
    },

    // ── Fun facts ───────────────────────────────────────────────────────────
    funFacts: [
      '🌿 深呼吸10回で心拍数を最大10bpm下げられます。',
      '💧 朝一番の水分補給で代謝が約30%アップします。',
      '🚶 20分間の散歩で創造的思考が平均81%向上します。',
      '🧘 1日5分のマインドフルネスで8週間で不安が30%減少します。',
      '🌸 2週間の感謝日記で長期的な幸福度が10%向上します。',
      '😊 幸せでなくても笑顔を作ると、ストレスホルモンが23%減少します。',
      '🌲 自然の中で20分過ごすとコルチゾールレベルが大幅に低下します。',
      '😴 20分間の仮眠で眠気なく覚醒度とパフォーマンスが向上します。',
      '🥦 葉酸が豊富な野菜（ほうれん草、ブロッコリー）は脳の健康を直接サポートします。',
      '🎵 好きな音楽を聴くとドーパミン — 幸せの化学物質 — が分泌されます。',
    ],

    // ── Exercise data ───────────────────────────────────────────────────────
    exercises: {
      'morning-walk': { title: '朝の第一歩', sub: '10分 · 屋外 · 運動', desc: '仕事前に10分間散歩しましょう。最初の一歩が一日のリズムを作ります。', full: '最初のミーティング前に新鮮な空気でリフレッシュ。朝のウォーキングは体を目覚めさせ、頭をスッキリさせ、意図を持って一日を始める合図になります。', steps: ['パソコンを開く前に外に出る', '楽なペースで10分間歩く', 'スマホはポケットに — ただ周りを観察する', '光、音、空気に気づく', '帰ったら新鮮なエネルギーで一日をスタート'] },
      'radio-taiso': { title: 'ラジオ体操リバイバル', sub: '3分 · チームで · 運動', desc: 'チームで3分間ラジオ体操をして、写真を撮りましょう。', full: '懐かしのラジオ体操を復活。血行を促進し、関節をほぐし、チームの一体感を生み出します。', steps: ['チームでオープンスペースに集まる', 'ラジオ体操の音源や動画を用意する', '3分間一緒に体操をする', '終わったらグループ写真を撮る', 'チームチャンネルでシェアしてリーフを獲得'] },
      'fuji-ascent': { title: '富士山登頂チャレンジ', sub: '継続 · 全社 · 運動', desc: '会社全体で歩数を記録し、バーチャルで富士山を登頂しましょう。', full: '富士山は標高3,776メートル — 日本の忍耐と美の象徴。同僚全員の一歩一歩がみんなの登頂に加算されます。', steps: ['アプリで毎日の歩数を記録する', '1,000歩ごとに山を1段登る', '会社の進捗バーが登っていくのを見る', '登頂をリードしている同僚を応援する', '頂上に到達したらみんなでお祝い！'] },
      'stretch-quest': { title: 'デスクストレッチクエスト', sub: '2分 · デスクで · 運動', desc: '2分間のデスクストレッチを完了して、今日のバッジをゲット。', full: '首、肩、手首をターゲットにしたガイド付きストレッチ。デスクワーカーの三大緊張ゾーンに効きます。', steps: ['背筋を伸ばして椅子を少し後ろに引く', '首回し：各方向にゆっくり5回', '肩回し：前5回、後ろ5回', '手首ストレッチ：腕を伸ばし指をそっと引く — 各10秒', '深呼吸して息を吐く。バッジ獲得！'] },
      'walking-meeting': { title: 'ウォーキングミーティング', sub: '20〜30分 · 屋外 · 運動', desc: '次のチームミーティングを歩きながら行いましょう。', full: 'ウォーキングミーティングはクリエイティブな成果を60%向上させます。横に並んで歩くことでよりオープンな思考が生まれます。', steps: ['次のチームミーティングでウォーキング形式を提案', 'オフィス近くのルートを選ぶ', '全員に伝達：スマホはしまって議論に集中', '20〜30分歩きながら話す', '帰ったらアプリに記録する'] },
      'team-silence': { title: 'チームサイレンス', sub: '5分 · チームで · 瞑想', desc: 'チーム全員で5分間の静寂を共有。スクリーンなし、会話なし。', full: '共有する静寂は2倍の力があります。一緒にスクリーンから離れることで集団リセットが生まれます。', steps: ['チームで5分間のサイレンスタイムを決める', '全員デバイスを置く', '楽な姿勢で座り自然に呼吸する', '思考が浮かんだら優しく呼吸に戻る', '5分後、笑顔で再びつながる'] },
      'full-moon-pause': { title: '満月のひととき', sub: '10分 · 全社 · 瞑想', desc: '毎月の満月に会社全体で10分間のガイド付き瞑想を行います。', full: '月に一度、会社の全同僚と同じ空の下で静けさを見つけましょう。', steps: ['アプリで今月の満月の日を確認する', '指定された時間に静かな場所を見つける', 'アプリのライブガイド瞑想に参加する', '楽な姿勢で座り音声ガイドに従う', '完了を記録してムーンバッジを獲得'] },
      'omoiyari-note': { title: '思いやりノート', sub: '3分 · どこでも · 交流', desc: '今日、同僚に感謝や励ましのメッセージを送りましょう。たった2文で十分です。', full: '「思いやり」とは求められる前に相手を気遣うこと。たった2文で誰かの午後を明るくできます。', steps: ['最近助けてくれた同僚を思い浮かべる', 'メッセージを開く — メール、Teams、手書きメモ', '2文書く：してくれたことと感じたこと', '考えすぎずに送る', 'アプリに思いやりの行動を記録'] },
      'lunch-roulette': { title: '部門間ランチルーレット', sub: '30分 · カフェテリア · 交流', desc: '他部門の人とランダムにマッチング。ランチやコーヒーを楽しみましょう。', full: '1回の会話、1つの新しい視点。まったく違うフロアから見た会社の姿を発見しましょう。', steps: ['アプリで今週のランチルーレットに登録', 'ランダムマッチングの通知を受け取る', '30分のランチまたはコーヒーの予定を立てる', '何でも話す — 仕事の議題は不要', 'ミートアップを記録してリーフを獲得'] },
      'gratitude-day': { title: '感謝の日', sub: '終日 · 全社 · 交流', desc: '一日、会社全体でデジタル感謝ウォールに投稿しましょう。', full: '感謝で埋まるウォールを見ましょう。感謝文化が強い企業は離職率が31%低くなります。', steps: ['アプリの会社感謝ウォールを開く', '最近違いを生んでくれた同僚を思い浮かべる', '名前と感謝の理由を1つ書く', 'ウォールに投稿 — 実名でも匿名でも', '他の人のメッセージを読んで感謝を感じる'] },
      'water-rhythm': { title: 'ウォーターリズム', sub: '終日 · どこでも · 栄養', desc: '勤務中に水を8杯記録しましょう。', full: '1時間ごとにリマインダーを設定して違いを感じましょう。軽い脱水でも集中力と気分に影響します。', steps: ['スマホに1時間ごとのリマインダーを設定', 'デスクに水のボトルを置いておく', '1時間ごとにコップ1杯飲む', '飲むたびにアプリに記録', 'パソコンを閉じる前に8杯達成'] },
      'shun-week': { title: '旬ウィーク', sub: '1週間 · 全社 · 栄養', desc: '1週間毎日旬の食材を食べて発見を記録しましょう。', full: '日本では「旬」を大切にします — 食材が最も栄養価が高く最もおいしい季節のピーク。', steps: ['アプリの旬の食材ガイドを確認', '毎日1つの旬の食材を選んで食べる', '食材と感想を記録 — 味、食感、発見', '希望すれば写真を会社チャンネルでシェア', '7日間完了で旬バッジを獲得'] },
      'team-veggie-check': { title: '午後の野菜チェック', sub: '5分 · ウェルネスラウンジ · 栄養', desc: 'チーム全員で野菜スコアをチェック。週末に最も改善した人が勝ち！', full: '非侵襲的な分光法でカロテノイドレベルを測定 — 野菜摂取量の指標です。', steps: ['チームでウェルネスラウンジ（2階）に行く', '野菜スコアステーションに並ぶ', '手のひらをセンサーに置いて30秒待つ', 'スコアをアプリに記録', '週末に誰が最も改善したかチェック'] },
      'oyasumi-countdown': { title: 'おやすみカウントダウン', sub: '夜 · 自宅で · 睡眠', desc: '就寝目標時間を設定し、実際の消灯時間を記録しましょう。', full: '「おやすみなさい」は明日の自分への約束。十分に休んだあなたが最も元気なバージョンです。', steps: ['アプリで就寝目標時間を設定', '1時間前：デバイスをサイレントに、照明を暗く', '穏やかな活動で過ごす — 読書、ストレッチ、お茶', 'ベッドに入ったら実際の時間を記録', '7晩続けて睡眠パターンを確認'] },
      'dream-team': { title: 'ドリームチーム', sub: '5晩 · チーム · 睡眠', desc: 'チーム全員で5日連続、平均7時間以上の睡眠を達成できますか？', full: 'チーム全員がよく眠ると、創造的思考、共感力、意思決定がすべて向上します。', steps: ['チームでドリームチームチャレンジに参加', '毎晩睡眠時間をアプリに記録', 'アプリが毎朝チームの匿名平均を表示', 'お互いサポート — 今週は深夜の通知禁止！', '5晩7時間平均を達成してバッジを獲得'] },
      'golden-sleep-week': { title: 'ゴールデンスリープウィーク', sub: '1週間 · 全社 · 睡眠', desc: '全員が1週間の睡眠を記録。7時間平均を目指しましょう。', full: '休息が集団エネルギーをどう支えるか発見しましょう。匿名データが会社の睡眠パターンを示します。', steps: ['アプリでゴールデンスリープウィークに参加', '7日間毎晩就寝・起床時間を記録', '毎朝匿名の会社睡眠ダッシュボードをチェック', '会社全体の7時間平均に貢献を目指す', '7晩すべて完了でゴールデンスリープバッジを獲得'] },
      'brain-boost': { title: '5分間ブレインブースト', sub: '5分 · どこでも · 学習', desc: '5分間まったく新しいことを学びましょう。', full: '小さな好奇心が複利で成長。マイクロラーニングが新しい神経回路を構築し脳を柔軟に保ちます。', steps: ['5分間のタイマーをセット', '知らないテーマを選ぶ — 辞書、Wikipedia、ポッドキャスト', 'マルチタスクなしで全集中', '学んだことを1文でまとめる', 'アプリに記録して好奇心を続ける'] },
      'knowledge-swap': { title: 'ナレッジスワップ', sub: '12分 · チームで · 学習', desc: 'チーム全員が2分間ずつ1つのことを教え合います。', full: '6人、12分、6つの新しいアイデア。集合知は自由に共有されたとき最も早く成長します。', steps: ['チームで15分のナレッジスワップセッションを予定', '各自2分間のシェア内容を準備', '順番に発表 — 中断なし全員集中', '最後に各自「知らなかった！」を1つシェア', 'セッションを記録してリーフを獲得'] },
      'kaizen-corner': { title: '改善コーナー', sub: '月1回 · 全社 · 学習', desc: '職場やプロセスの小さな改善アイデアを1つ提出。', full: '小さな変化、大きなインパクト — 改善（カイゼン）の精神がここに息づいています。', steps: ['もっと良くできることを1つ考える', 'アプリのカイゼンコーナーに改善アイデアを提出', 'アイデアはウェルネスチームが毎月レビュー', '最良のアイデアは全社投票にかけられる', '採用されたアイデアは実現され提案者が表彰！'] },
      'box-breath': { title: 'ボックス呼吸法', sub: '5分 · デスクで · 呼吸', desc: 'プレッシャー下での冷静法。4秒吸い、止め、4秒吐き、止める。', full: 'ボックスブリージングはCO₂とO₂のバランスを整え、穏やかで集中した状態を作ります。', steps: ['4カウントでゆっくり息を全部吐く', '4カウント止める', '鼻から4カウントで吸う', '4カウント止める', '4回繰り返す'] },
      '478': { title: '4-7-8呼吸法', sub: '5分 · デスクで · 呼吸', desc: '不安を即座に軽減する呼吸法。4秒吸い、7秒止め、8秒吐く。', full: '4-7-8メソッドは神経系の天然の鎮静剤として作用します。', steps: ['楽な姿勢で座り目を閉じる', '鼻から4秒かけて吸う', '7秒間息を止める', '口から8秒かけて完全に吐く', '3〜4サイクル繰り返す'] },
      'mindful': { title: 'ガイド付きマインドフルネス', sub: '10分 · 静かな場所 · 瞑想', desc: '勤務中に自分を中心に戻す10分間のマインドフルネス。', full: 'マインドフルネス瞑想は反芻思考を減らしコルチゾールを下げ集中力を改善します。', steps: ['静かな場所を見つけて楽に座る', '目を閉じて深呼吸を3回', '呼吸の感覚に集中する', '思考が浮かんだら優しく呼吸に戻る', '10分後ゆっくり目を開ける'] },
      'stretch': { title: 'デスクストレッチ', sub: '5分 · デスクで · 運動', desc: '首、肩、背中の5分間ストレッチ。マットもスペースも不要。', full: '長時間の座位は筋肉の緊張と血行不良を引き起こします。', steps: ['首回し：各方向にゆっくり5回', '肩すくめ：5秒キープして離す — 5回', '胸開き：背中で両手を組んで持ち上げる', '座った前屈：太ももに向かって体を倒す', '手首ストレッチ：腕を伸ばし指を引く'] },
      'walk': { title: '散歩', sub: '10〜15分 · 屋外 · 運動', desc: '10分間外に出ましょう。新鮮な空気と軽い運動が気分を高めます。', full: 'ウォーキングは最も効果的でアクセスしやすい運動の一つです。', steps: ['10分のタイマーを設定', 'スクリーンを置いていく', '楽で快適なペースで歩く', '見えるもの5つ、聞こえる音3つに気づく', 'リフレッシュして帰る！'] },
      'water': { title: '水分補給チェック', sub: '1分 · どこでも · クイック', desc: 'コップ1杯の水を飲みましょう。脱水は疲労の隠れた原因です。', full: '軽い脱水でも集中力と気分に大きな低下を引き起こします。', steps: ['デスクから立ち上がる', 'コップ1杯の水を注ぐ', 'ゆっくりマインドフルに飲む', 'リフレッシュされた感覚に気づく'] },
      'doodle': { title: 'マインドフルドゥードル', sub: '5分 · デスクで · クリエイティブ', desc: 'ペンを持って5分間自由に落書き。芸術的スキル不要！', full: '落書きはクリエイティブな脳を活性化し、考えすぎを減らすストレス解消法です。', steps: ['紙とペンを用意する', '5分間のタイマーを設定', '自由に描く — 形、パターン、何でも！', '落書きを判断せずただ流れに任せる', '終わった後の気持ちに気づく'] },
      'gratitude': { title: '3つの感謝', sub: '3分 · どこでも · クリエイティブ', desc: '今日感謝していることを3つ書きましょう。脳をポジティブに再配線します。', full: '定期的な感謝の実践は幸福度を最大25%向上させます。', steps: ['メモアプリを開くか紙を用意', '今日感謝している具体的なことを3つ考える', 'それぞれ1文の詳細を添えて書く', '自分で読み返す', 'この気持ちを一日中持ち続ける'] },
      'veggie': { title: '野菜レベルスキャン', sub: '5分 · ウェルネスラウンジ · テック', desc: 'スキャナーで野菜微量栄養素スコアをチェック。', full: '野菜スキャナーは非侵襲的な分光法でカロテノイドレベルを推定します。', steps: ['ウェルネスラウンジ（2階）に行く', '野菜スコアステーションに向かう', '手のひらをセンサーに置く', '30秒待ってスコアを確認', '結果をアプリに記録する'] },
      'aroma': { title: 'ムードアロマセラピー', sub: '10分 · ウェルネスラウンジ · テック', desc: 'アロマステーションで気分に合ったブレンドを選びましょう。', full: 'アロマセラピーには気分とストレスに対する実証された効果があります。', steps: ['ウェルネスラウンジ（2階）を訪れる', '画面で現在の気分を選ぶ', 'システムがブレンドを提案', 'アロマポッドで10分間過ごす', 'リフレッシュしてデスクに戻る！'] },
    },
  },
};

export default translations;
