export const SCREENS = {
    WELCOME: 'WELCOME',
    HOW_IT_WORKS: 'HOW_IT_WORKS',
    TEST_INTRO: 'TEST_INTRO',
    TEST_QUESTION: 'TEST_QUESTION',
    RESULT: 'RESULT',
    FOCUS_AREA: 'FOCUS_AREA',
    PROGRAM_START: 'PROGRAM_START',
    DAILY_STATE: 'DAILY_STATE',
    TODAYS_MISSION: 'TODAYS_MISSION',
    MISSION_COMPLETE: 'MISSION_COMPLETE',
    DASHBOARD: 'DASHBOARD',
    PAYWALL: 'PAYWALL'
};

export const CONTENT = {
    WELCOME: {
        brand: 'mode.I',
        headline: 'Build consistent action. Change how you live.',
        body: 'A structured behavioral system that identifies what blocks you, guides you through one focus area at a time, and helps you create real change through daily missions.',
        support: '3-minute assessment • 30-day path • adaptive missions',
        btn: 'Start Assessment',
        footer: 'No content. No motivation. Only action.'
    },
    HOW_IT_WORKS: {
        title: 'How the system works',
        steps: [
            'Take a short behavioral assessment',
            'Discover your current blocking pattern',
            'Choose one life area to transform',
            'Follow adaptive daily missions for 30 days'
        ],
        bottomText: 'The system adjusts to your state, progress and resistance level.',
        btn: 'Continue'
    },
    TEST_INTRO: {
        title: 'Find what blocks your action',
        body: 'This short assessment identifies the behavioral pattern that most often stops you from doing what you know you should do.',
        lines: [
            '18 questions',
            'No labels',
            'No right or wrong answers'
        ],
        resultLine: 'Result: one dominant pattern + personalized path',
        btn: 'Start Test'
    },
    TEST_QUESTION: {
        progress: 'Question 4 of 18',
        question: 'When you know something is important, what usually happens?',
        options: [
            'I postpone it even when I know I should do it',
            'I overthink the best possible way to do it',
            'I start but quickly lose focus or direction',
            'I put other people or other tasks first'
        ],
        btn: 'Next',
        smallText: 'Answer instinctively.'
    },
    RESULT: {
        title: 'Your dominant pattern',
        patternName: 'The Overthinker',
        description: 'You don’t lack ability. You delay action because you wait for clarity, certainty or the perfect moment.',
        sections: [
            { title: 'How this shows up', items: ['You think too much before starting', 'You delay decisions', 'You feel stuck even when you know what to do'] },
            { title: 'Your strength', items: ['High awareness', 'Strong standards', 'Ability to see details others miss'] },
            { title: 'What this journey will build', items: ['Action before certainty', 'Faster decisions', 'Consistent execution'] }
        ],
        btn: 'Choose Focus Area',
        smallText: 'Your pattern does not define you. It shows where to start.'
    },
    FOCUS_AREA: {
        title: 'Choose one area for the next 30 days',
        body: 'Focus on one sphere at a time to create real change.',
        options: [
            { title: 'Discipline', desc: 'Build consistency and finish what you start' },
            { title: 'Confidence', desc: 'Act without waiting for perfect conditions' },
            { title: 'Career / Money', desc: 'Take action instead of postponing decisions' },
            { title: 'Relationships', desc: 'Stop repeating the same patterns' },
            { title: 'Clarity / Direction', desc: 'Reduce confusion and move forward' }
        ],
        recommended: 'Discipline',
        btn: 'Start 30-Day Path',
        smallText: 'You can change focus next month.'
    },
    PROGRAM_START: {
        title: 'Your 30-day path is ready',
        pattern: 'The Overthinker',
        focusArea: 'Discipline',
        goal: 'Build consistent action without overthinking',
        map: [
            'Week 1 — Awareness',
            'Week 2 — Stabilization',
            'Week 3 — Expansion',
            'Week 4 — Integration'
        ],
        body: 'You will receive one mission per day. Difficulty adapts to your state and progress.',
        btn: 'Start Day 1',
        smallText: 'No long tasks. No overload. Only one step per day.'
    },
    DAILY_STATE: {
        title: 'How are you today?',
        body: 'Your mission will adapt to your current state.',
        inputs: ['Energy', 'Focus', 'Stress', 'Confidence', 'Clarity'],
        smallText: 'Honest answers = better missions',
        btn: 'Generate Today’s Mission',
        bottomText: 'The system adjusts difficulty automatically.'
    },
    TODAYS_MISSION: {
        topLabel: 'Day 1 of 30',
        tag: 'State-adjusted mission',
        title: 'Act before you feel ready',
        body: 'Choose one task you have been overthinking and spend 10 focused minutes doing the first visible step.',
        microVersion: 'If resistance is high — work for 2 minutes only.',
        reflection: 'What were you waiting for before starting?',
        bonus: 'Complete before 2 PM to earn extra points.',
        btn: 'Mark as Completed',
        smallText: 'One mission. Every day.'
    },
    MISSION_COMPLETE: {
        title: 'Mission completed',
        body: 'You acted before certainty. This is how your pattern starts to change.',
        rewards: [
            { label: 'XP', val: '+10' },
            { label: 'Bonus XP', val: '+5' },
            { label: 'Streak', val: '1 day' },
            { label: 'Transformation Index', val: '+2' }
        ],
        text: 'Consistency grows through small actions.',
        smallText: 'Day 2 unlocks tomorrow.',
        btn: 'View Progress'
    },
    DASHBOARD: {
        title: 'Your progress',
        stats: {
            pattern: 'The Overthinker',
            focus: 'Discipline',
            day: '1 / 30',
            xp: '15',
            streak: '1 day',
            level: '1'
        },
        index: [
            { label: 'Consistency', value: 24, max: 100 },
            { label: 'Action', value: 18, max: 100 },
            { label: 'Clarity', value: 31, max: 100 },
            { label: 'Resilience', value: 20, max: 100 }
        ],
        insightTitle: 'What changed today',
        insightDesc: 'You moved from thinking to action.',
        btn: 'Continue Journey',
        smallText: 'Progress builds identity.'
    },
    PAYWALL: {
        title: 'Unlock the full transformation path',
        body: 'Continue your adaptive 30-day journey, unlock new missions, track your progress and build real behavioral change.',
        includes: [
            'Full 30-day program',
            'Adaptive daily missions',
            'Transformation dashboard',
            'Rewards and streak system',
            'Weekly insights'
        ],
        pricing: [
            { label: 'Monthly', price: '€15 / month' },
            { label: 'Annual', price: '€120 / year' }
        ],
        btn: 'Start Free 3-Day Access',
        smallText: 'Cancel anytime',
        bottomText: 'Real change requires consistency.'
    }
};
