import { SCREENS, CONTENT } from './constants.js';
import { PatternEngine } from './PatternEngine.js';

class App {
    constructor() {
        this.appElement = document.getElementById('app');
        this.state = {
            currentScreen: SCREENS.WELCOME,
            userState: { energy: 0, focus: 0, stress: 0, confidence: 0, clarity: 0 },
            results: null,
            missionIntensity: 'normal',
            stats: { xp: 15, transIndex: 8.4, streak: 1 }
        };
        this.render();
    }

    setState(newState) {
        this.state = { ...this.state, ...newState };
        this.render();
    }

    render() {
        this.appElement.innerHTML = '';
        const screen = document.createElement('div');
        screen.className = 'screen';

        switch (this.state.currentScreen) {
            case SCREENS.WELCOME: {
                const c = CONTENT.WELCOME;
                screen.innerHTML = `
                    <div style="margin-top: 40px">
                        <div class="brand-label">${c.brand}</div>
                        <h1 style="margin-top: 32px">${c.headline}</h1>
                        <p style="margin-top: 16px">${c.body}</p>
                        <div style="margin-top: 24px; display: flex; align-items: center; gap: 8px">
                            <div style="width: 4px; height: 4px; background: var(--accent-primary); border-radius: 2px"></div>
                            <span class="small-text">${c.support}</span>
                        </div>
                    </div>
                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px">
                        <button class="btn-primary" id="btn-next">${c.btn}</button>
                        <div style="text-align: center">
                            <span class="micro-text">${c.footer}</span>
                        </div>
                    </div>
                `;
                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.HOW_IT_WORKS });
                break;
            }

            case SCREENS.HOW_IT_WORKS: {
                const c = CONTENT.HOW_IT_WORKS;
                screen.innerHTML = `
                    <h2 style="margin-top: 20px">${c.title}</h2>
                    <div class="grid" style="margin-top: 32px; gap: 12px">
                        ${c.steps.map((step, i) => `
                            <div class="card card-sm flex-center" style="justify-content: flex-start; gap: 16px;">
                                <div style="font-size: 12px; font-weight: 600; width: 24px; height: 24px; border: 1px solid var(--border-divider); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: var(--text-secondary)">${i + 1}</div>
                                <div style="font-size: 14px; font-weight: 400; color: var(--text-primary)">${step}</div>
                            </div>
                        `).join('')}
                    </div>
                    <p style="margin-top: 24px; text-align: center" class="small-text">${c.bottomText}</p>
                    <button class="btn-primary" id="btn-next" style="margin-top: auto">${c.btn}</button>
                `;
                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.TEST_INTRO });
                break;
            }

            case SCREENS.TEST_INTRO: {
                const c = CONTENT.TEST_INTRO;
                screen.innerHTML = `
                    <div style="margin-top: 60px">
                        <h2>${c.title}</h2>
                        <p style="margin-top: 16px">${c.body}</p>
                        
                        <div class="grid" style="margin-top: 40px; gap: 16px">
                            ${c.lines.map(s => `
                                <div style="display: flex; align-items: center; gap: 12px">
                                    <div style="width: 4px; height: 4px; border-radius: 2px; background: var(--accent-primary)"></div>
                                    <div class="small-text" style="color: var(--text-primary)">${s}</div>
                                </div>
                            `).join('')}
                        </div>
                        <div class="divider"></div>
                        <div class="small-text" style="color: var(--text-primary)">${c.resultLine}</div>
                    </div>
                    <button class="btn-primary" id="btn-next" style="margin-top: auto">${c.btn}</button>
                `;
                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.TEST_QUESTION });
                break;
            }

            case SCREENS.TEST_QUESTION: {
                const c = CONTENT.TEST_QUESTION;
                screen.innerHTML = `
                    <div class="tag-label" style="margin-top: 10px">${c.progress}</div>
                    <h2 style="margin-top: 16px">${c.question}</h2>
                    <div class="grid" style="margin-top: 40px; gap: 12px">
                        ${c.options.map(opt => `
                            <div class="card card-sm option-card" style="font-size: 15px; font-weight: 400; color: var(--text-primary)">${opt}</div>
                        `).join('')}
                    </div>
                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px">
                        <button class="btn-primary" id="btn-next" disabled>${c.btn}</button>
                        <div style="text-align: center">
                            <span class="micro-text">${c.smallText}</span>
                        </div>
                    </div>
                `;
                const cards = screen.querySelectorAll('.option-card');
                const nextBtn = screen.querySelector('#btn-next');
                cards.forEach(card => {
                    card.onclick = () => {
                        cards.forEach(c => c.classList.remove('selected'));
                        card.classList.add('selected');
                        nextBtn.disabled = false;
                    };
                });
                nextBtn.onclick = () => this.setState({ currentScreen: SCREENS.RESULT });
                break;
            }

            case SCREENS.RESULT: {
                const c = CONTENT.RESULT;
                screen.innerHTML = `
                    <div class="tag-label" style="color: var(--accent-primary); margin-top: 10px">${c.title}</div>
                    <h1 style="margin-top: 12px">${c.patternName}</h1>
                    <p style="margin-top: 8px; font-weight: 400">${c.description}</p>
                    
                    <div style="margin-top: 32px; flex: 1; overflow-y: auto; padding-bottom: 20px">
                        ${c.sections.map(sec => `
                            <div style="margin-bottom: 24px">
                                <div class="tag-label" style="margin-bottom: 12px; color: var(--text-secondary)">${sec.title}</div>
                                <div class="grid" style="gap: 10px">
                                    ${sec.items.map(item => `
                                        <div style="display: flex; gap: 12px; font-size: 14px; color: var(--text-primary)">
                                            <span style="color: var(--accent-primary)">•</span>
                                            <span>${item}</span>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px">
                        <button class="btn-primary" id="btn-next">${c.btn}</button>
                        <div style="text-align: center">
                            <span class="micro-text">${c.smallText}</span>
                        </div>
                    </div>
                `;
                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.FOCUS_AREA });
                break;
            }

            case SCREENS.FOCUS_AREA: {
                const c = CONTENT.FOCUS_AREA;
                screen.innerHTML = `
                    <h2 style="margin-top: 10px">${c.title}</h2>
                    <p style="margin-top: 12px">${c.body}</p>
                    <div class="grid" style="margin-top: 24px; gap: 10px; flex: 1; overflow-y: auto; padding-bottom: 20px">
                        ${c.options.map(o => `
                            <div class="card card-sm option-card ${o.title === c.recommended ? 'selected' : ''}" style="display: flex; flex-direction: column; gap: 4px;">
                                <div class="flex-between">
                                    <span style="font-weight: 500; font-size: 15px; color: var(--text-primary)">${o.title}</span>
                                    ${o.title === c.recommended ? '<span class="tag-label" style="font-size: 10px; color: var(--accent-primary); letter-spacing: 0.05em">Recommended</span>' : ''}
                                </div>
                                <div class="small-text">${o.desc}</div>
                            </div>
                        `).join('')}
                    </div>
                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px; padding-top: 16px">
                        <button class="btn-primary" id="btn-next">${c.btn}</button>
                        <div style="text-align: center">
                            <span class="micro-text">${c.smallText}</span>
                        </div>
                    </div>
                `;
                
                const cards = screen.querySelectorAll('.option-card');
                cards.forEach(card => {
                    card.onclick = () => {
                        cards.forEach(c => c.classList.remove('selected'));
                        card.classList.add('selected');
                    };
                });

                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.PROGRAM_START });
                break;
            }

            case SCREENS.PROGRAM_START: {
                const c = CONTENT.PROGRAM_START;
                screen.innerHTML = `
                    <h2 style="margin-top: 10px">${c.title}</h2>
                    <div class="grid" style="margin-top: 24px; gap: 12px">
                         <div style="display: flex; gap: 12px">
                            <div class="card card-sm" style="flex: 1">
                                <span class="tag-label">Pattern</span>
                                <div style="font-weight: 500; margin-top: 4px; font-size: 15px; color: var(--text-primary)">${c.pattern}</div>
                            </div>
                            <div class="card card-sm" style="flex: 1">
                                <span class="tag-label">Focus</span>
                                <div style="font-weight: 500; margin-top: 4px; font-size: 15px; color: var(--text-primary)">${c.focusArea}</div>
                            </div>
                         </div>
                        <div class="card card-sm">
                            <span class="tag-label">Goal</span>
                            <div style="font-weight: 500; margin-top: 4px; font-size: 15px; color: var(--text-primary)">${c.goal}</div>
                        </div>
                    </div>

                    <div style="margin-top: 32px">
                        <div class="tag-label" style="margin-bottom: 16px">Progress map</div>
                        <div class="grid" style="gap: 12px">
                            ${c.map.map((w, i) => `
                                <div style="display: flex; align-items: center; gap: 16px">
                                    <div style="width: 24px; height: 24px; border-radius: 12px; border: 1px solid ${i === 0 ? 'var(--accent-primary)' : 'var(--border-divider)'}; background: ${i === 0 ? 'var(--accent-soft-bg)' : 'transparent'}; font-size: 10px; display: flex; align-items: center; justify-content: center; font-weight: 600; color: ${i === 0 ? 'var(--accent-primary)' : 'var(--text-muted)'}">${i + 1}</div>
                                    <div style="font-size: 14px; font-weight: 400; color: ${i === 0 ? 'var(--text-primary)' : 'var(--text-muted)'}">${w}</div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <p style="margin-top: 32px">${c.body}</p>

                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px">
                        <button class="btn-primary" id="btn-next">${c.btn}</button>
                        <div style="text-align: center">
                            <span class="micro-text">${c.smallText}</span>
                        </div>
                    </div>
                `;
                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.DAILY_STATE });
                break;
            }

            case SCREENS.DAILY_STATE: {
                const c = CONTENT.DAILY_STATE;
                screen.innerHTML = `
                    <h1 style="margin-top: 20px">${c.title}</h1>
                    <p style="margin-top: 8px">${c.body}</p>
                    <div style="margin-top: 36px">
                        ${c.inputs.map(m => `
                            <div class="metric-row">
                                <span class="metric-label">${m}</span>
                                <div class="chips-container" data-metric="${m.toLowerCase()}">
                                    ${[1, 2, 3, 4, 5].map(v => `
                                        <div class="chip" data-value="${v}">${v}</div>
                                    `).join('')}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div id="intensity-indicator" style="margin-top: 16px; text-align: center; height: 16px"></div>
                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px">
                        <div style="text-align: center">
                            <span class="micro-text">${c.smallText}</span>
                        </div>
                        <button class="btn-primary" id="btn-generate" disabled>${c.btn}</button>
                        <div style="text-align: center">
                            <span class="micro-text">${c.bottomText}</span>
                        </div>
                    </div>
                `;

                const metricStates = { energy: 0, focus: 0, stress: 0, confidence: 0, clarity: 0 };
                const generateBtn = screen.querySelector('#btn-generate');

                const updateValidation = () => {
                    const allSelected = Object.values(metricStates).every(v => v > 0);
                    generateBtn.disabled = !allSelected;
                };

                screen.querySelectorAll('.chip').forEach(chip => {
                    chip.onclick = () => {
                        const container = chip.parentElement;
                        const metric = container.dataset.metric;
                        const val = parseInt(chip.dataset.value);
                        container.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
                        chip.classList.add('selected');
                        metricStates[metric] = val;
                        updateValidation();
                    };
                });

                generateBtn.onclick = () => {
                    const intensity = PatternEngine.getMissionIntensity(metricStates);
                    this.setState({ userState: metricStates, missionIntensity: intensity, currentScreen: SCREENS.TODAYS_MISSION });
                };
                break;
            }

            case SCREENS.TODAYS_MISSION: {
                const c = CONTENT.TODAYS_MISSION;
                const isMicro = this.state.missionIntensity === 'micro';
                screen.innerHTML = `
                    <div class="flex-between" style="margin-top: 10px">
                        <span class="tag-label">${c.topLabel}</span>
                        <span style="font-size: 10px; font-weight: 600; padding: 4px 8px; border-radius: 4px; border: 1px solid var(--accent-soft-border); color: var(--accent-primary); background: var(--accent-soft-bg)">${c.tag}</span>
                    </div>
                    <h2 style="margin-top: 24px">${c.title}</h2>
                    
                    <div class="card" style="margin-top: 24px; border-left: 2px solid var(--accent-primary)">
                        <p style="color: var(--text-primary); font-weight: 500">${c.body}</p>
                    </div>

                    ${isMicro ? `
                    <div class="card card-sm" style="margin-top: 16px; border-left: 2px solid var(--text-disabled); background: var(--bg-secondary)">
                        <div class="tag-label" style="margin-bottom: 8px">Micro Version</div>
                        <p class="small-text" style="color: var(--text-primary)">${c.microVersion}</p>
                    </div>
                    ` : ''}
                    
                    <div style="margin-top: 32px">
                        <div class="tag-label" style="margin-bottom: 12px">Reflection</div>
                        <p class="small-text" style="font-style: italic">"${c.reflection}"</p>
                    </div>

                    <div class="divider"></div>

                    <div style="display: flex; align-items: center; gap: 10px">
                        <div style="width: 6px; height: 6px; border-radius: 3px; background: var(--accent-primary)"></div>
                        <span class="small-text" style="color: var(--text-primary)">Bonus: ${c.bonus}</span>
                    </div>

                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px">
                        <button class="btn-primary" id="btn-next">${c.btn}</button>
                        <div style="text-align: center">
                             <span class="micro-text">${c.smallText}</span>
                        </div>
                    </div>
                `;
                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.MISSION_COMPLETE });
                break;
            }

            case SCREENS.MISSION_COMPLETE: {
                const c = CONTENT.MISSION_COMPLETE;
                screen.innerHTML = `
                    <div style="flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; margin-top: -40px">
                        <h2 style="color: var(--text-primary)">${c.title}</h2>
                        <p style="margin-top: 16px; max-width: 280px">${c.body}</p>
                        
                        <div class="grid" style="grid-template-columns: 1fr 1fr; margin-top: 48px; width: 100%; gap: 12px">
                            ${c.rewards.map(r => `
                                <div class="card card-sm" style="display: flex; flex-direction: column; gap: 4px; padding: 16px">
                                    <div style="font-size: 20px; font-weight: 500; color: var(--text-primary)">${r.val}</div>
                                    <div class="tag-label" style="font-size: 10px; color: var(--accent-primary)">${r.label}</div>
                                </div>
                            `).join('')}
                        </div>
                        <p style="margin-top: 32px" class="small-text">${c.text}</p>
                    </div>
                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px">
                        <div style="text-align: center">
                            <span class="micro-text">${c.smallText}</span>
                        </div>
                        <button class="btn-primary" id="btn-next">${c.btn}</button>
                    </div>
                `;
                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.DASHBOARD });
                break;
            }

            case SCREENS.DASHBOARD: {
                const c = CONTENT.DASHBOARD;
                screen.innerHTML = `
                    <h2 style="margin-top: 10px">${c.title}</h2>
                    
                    <div class="grid" style="grid-template-columns: 2fr 2fr 1fr; margin-top: 24px; gap: 10px">
                        <div class="card card-sm">
                            <div class="tag-label" style="font-size: 10px">Pattern</div>
                            <div style="font-size: 14px; font-weight: 500; color: var(--text-primary); margin-top: 4px">${c.stats.pattern}</div>
                        </div>
                        <div class="card card-sm">
                            <div class="tag-label" style="font-size: 10px">Focus</div>
                            <div style="font-size: 14px; font-weight: 500; color: var(--text-primary); margin-top: 4px">${c.stats.focus}</div>
                        </div>
                        <div class="card card-sm">
                            <div class="tag-label" style="font-size: 10px">Day</div>
                            <div style="font-size: 14px; font-weight: 500; color: var(--text-primary); margin-top: 4px; white-space: nowrap">${c.stats.day}</div>
                        </div>
                    </div>
                    <div class="grid" style="grid-template-columns: 1fr 1fr 1fr; margin-top: 10px; gap: 10px">
                        <div class="card card-sm">
                            <div class="tag-label" style="font-size: 10px">XP</div>
                            <div style="font-size: 14px; font-weight: 500; color: var(--text-primary); margin-top: 4px">${c.stats.xp}</div>
                        </div>
                        <div class="card card-sm">
                            <div class="tag-label" style="font-size: 10px">Streak</div>
                            <div style="font-size: 14px; font-weight: 500; color: var(--text-primary); margin-top: 4px">${c.stats.streak}</div>
                        </div>
                        <div class="card card-sm">
                            <div class="tag-label" style="font-size: 10px">Level</div>
                            <div style="font-size: 14px; font-weight: 500; color: var(--text-primary); margin-top: 4px">${c.stats.level}</div>
                        </div>
                    </div>

                    <div style="margin-top: 32px">
                        <div class="tag-label" style="margin-bottom: 16px">Transformation Index</div>
                        <div class="grid" style="gap: 16px">
                            ${c.index.map(p => `
                                <div style="display: flex; align-items: center; gap: 16px">
                                    <div style="width: 32px; font-size: 14px; font-weight: 500; color: var(--text-primary); text-align: right">${p.value}</div>
                                    <div style="flex: 1">
                                        <div class="flex-between" style="margin-bottom: 6px">
                                            <span class="small-text">${p.label}</span>
                                        </div>
                                        <div class="progress-track">
                                            <div class="progress-fill" style="width: ${(p.value / p.max) * 100}%"></div>
                                        </div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>

                    <div class="card card-sm" style="margin-top: 32px; border-left: 2px solid var(--accent-primary)">
                        <div class="tag-label" style="color: var(--accent-primary)">${c.insightTitle}</div>
                        <p style="font-size: 14px; margin-top: 8px; color: var(--text-primary)">${c.insightDesc}</p>
                    </div>

                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px; padding-top: 16px">
                         <button class="btn-primary" id="btn-next">${c.btn}</button>
                         <div style="text-align: center">
                            <span class="micro-text">${c.smallText}</span>
                        </div>
                    </div>
                `;
                screen.querySelector('#btn-next').onclick = () => this.setState({ currentScreen: SCREENS.PAYWALL });
                break;
            }

            case SCREENS.PAYWALL: {
                const c = CONTENT.PAYWALL;
                screen.innerHTML = `
                    <div style="text-align: center; margin-top: 20px">
                        <h2>${c.title}</h2>
                        <p style="margin-top: 16px">${c.body}</p>
                    </div>

                    <div class="grid" style="margin-top: 40px; gap: 12px; padding: 0 16px">
                        ${c.includes.map(inc => `
                            <div style="display: flex; align-items: center;">
                                <div class="check-icon">✓</div>
                                <span class="small-text" style="color: var(--text-primary)">${inc}</span>
                            </div>
                        `).join('')}
                    </div>

                    <div class="grid" style="grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 40px">
                        ${c.pricing.map(plan => `
                            <div class="card option-card ${plan.label === 'Annual' ? 'selected' : ''}" style="text-align: center; padding: 24px 16px;">
                                <div class="tag-label" style="margin-bottom: 8px">${plan.label}</div>
                                <div style="font-size: 16px; font-weight: 500; color: var(--text-primary)">${plan.price}</div>
                            </div>
                        `).join('')}
                    </div>

                    <div style="margin-top: auto; display: flex; flex-direction: column; gap: 16px">
                        <button class="btn-primary" id="btn-next">${c.btn}</button>
                        <div style="text-align: center">
                            <span class="micro-text">${c.smallText}</span>
                        </div>
                        <div style="text-align: center">
                            <span class="micro-text">${c.bottomText}</span>
                        </div>
                        <button id="btn-restart" style="background: none; border: none; color: var(--text-muted); font-size: 12px; margin-top: 16px; cursor: pointer;">Restart Demo</button>
                    </div>
                `;
                screen.querySelector('#btn-restart').onclick = () => this.setState({ currentScreen: SCREENS.WELCOME });
                
                const cards = screen.querySelectorAll('.option-card');
                cards.forEach(card => {
                    card.onclick = () => {
                        cards.forEach(ci => ci.classList.remove('selected'));
                        card.classList.add('selected');
                    };
                });
                break;
            }
        }

        this.appElement.appendChild(screen);
    }
}

new App();
