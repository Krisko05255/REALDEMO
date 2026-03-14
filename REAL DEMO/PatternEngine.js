/**
 * PatternEngine.js
 * Adaptive logic for Behavioral Identity OS
 * Determines mission intensity based on user state.
 */

export const PatternEngine = {
    /**
     * @param {Object} state - User state object { energy: 1-5, focus: 1-5, stress: 1-5, confidence: 1-5, clarity: 1-5 }
     * @returns {String} 'normal' | 'micro'
     */
    getMissionIntensity: (state) => {
        // High Stress (4-5) or Low Energy (1-2) triggers Micro Version
        if (state.stress >= 4 || state.energy <= 2) {
            return 'micro';
        }
        return 'normal';
    },

    getPersonalPattern: (testResults) => {
        // In this demo version, we default to 'The Overthinker'
        return {
            title: 'The Overthinker',
            description: 'You possess high analytical clarity but often stall in the transition to action. Your cognitive processing is your greatest strength and your primary bottleneck.',
            strengths: ['Analytical Depth', 'Risk Mitigation', 'Strategic Vision'],
            buildAreas: ['Action Friction', 'Decision Speed', 'Analysis Paralysis'],
            color: 'var(--color-clarity)'
        };
    }
};
