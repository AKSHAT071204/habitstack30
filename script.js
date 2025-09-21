// HabitStack 30 - 30-Day Habit Formation Tracker
class HabitTracker {
    constructor() {
        this.habitData = [
            {
                "day": 1,
                "title": "Stabilize Routine - Day 1",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "60 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Write full timetable and aim for 50–70% adherence",
                "adsRequired": 0
            },
            {
                "day": 2,
                "title": "Stabilize Routine - Day 2",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "60 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Add 3-min meditation pre-deep-work",
                "adsRequired": 0
            },
            {
                "day": 3,
                "title": "Stabilize Routine - Day 3",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "60 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Add 20-min post-lunch walk as low-stimulation break",
                "adsRequired": 0
            },
            {
                "day": 4,
                "title": "Stabilize Routine - Day 4",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "60 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Add 25-min skill block (writing/English/interview practice)",
                "adsRequired": 1
            },
            {
                "day": 5,
                "title": "Stabilize Routine - Day 5",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "60 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Enable distraction blockers for deep-work hours",
                "adsRequired": 1
            },
            {
                "day": 6,
                "title": "Stabilize Routine - Day 6",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "60 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Eat only one-ingredient meals until 6 PM",
                "adsRequired": 1
            },
            {
                "day": 7,
                "title": "Weekly Review - Day 7",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "60 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Do 15-min weekly review: wins, slips, tweaks",
                "adsRequired": 1
            },
            {
                "day": 8,
                "title": "Progressive Overload - Day 8",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "70 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Add +10 min deep work (or 1 Pomodoro)",
                "adsRequired": 1
            },
            {
                "day": 9,
                "title": "Progressive Overload - Day 9",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "70 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Increase meditation to 5 min + 1 no-phone morning hour",
                "adsRequired": 1
            },
            {
                "day": 10,
                "title": "Progressive Overload - Day 10",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "70 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Add a second 20-min walk later in day",
                "adsRequired": 1
            },
            {
                "day": 11,
                "title": "Progressive Overload - Day 11",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "70 min deep work before social media",
                    "Strength session with logged sets/reps",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Track sets/reps in notes",
                "adsRequired": 1
            },
            {
                "day": 12,
                "title": "Progressive Overload - Day 12",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "70 min deep work before social media",
                    "Strength or 20-min walk",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "20-min focused reading post-lunch + annotate 3 insights",
                "adsRequired": 1
            },
            {
                "day": 13,
                "title": "Progressive Overload - Day 13",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "70 min deep work before social media",
                    "Strength or 20-min walk",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "24-hr lite detox: no short-form, no junk, minimal screens",
                "adsRequired": 1
            },
            {
                "day": 14,
                "title": "Weekly Review - Day 14",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "70 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM + weekly review",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Pre-write next week's template",
                "adsRequired": 1
            },
            {
                "day": 15,
                "title": "Refine Environment - Day 15",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "80 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Create morning ritual: desk setup + start cue",
                "adsRequired": 1
            },
            {
                "day": 16,
                "title": "Refine Environment - Day 16",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "80 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Remove one more instant-gratification trigger",
                "adsRequired": 1
            },
            {
                "day": 17,
                "title": "Refine Environment - Day 17",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "80 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "10-min evening tidy + lay out clothes for tomorrow",
                "adsRequired": 1
            },
            {
                "day": 18,
                "title": "Refine Environment - Day 18",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "80 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Add 30-min deep-work booster in 2nd half of day",
                "adsRequired": 1
            },
            {
                "day": 19,
                "title": "Refine Environment - Day 19",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "80 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Prep default breakfast & lunch for next 3 days",
                "adsRequired": 1
            },
            {
                "day": 20,
                "title": "Refine Environment - Day 20",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "80 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Send daily plan or result to accountability partner",
                "adsRequired": 1
            },
            {
                "day": 21,
                "title": "Weekly Review - Day 21",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "80 min deep work before social media",
                    "2x 20-min walks or strength + walk mix",
                    "Journal AM/PM + weekly review",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Write 1-page lessons learned summary",
                "adsRequired": 2
            },
            {
                "day": 22,
                "title": "Performance & Resilience - Day 22",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "20 min walk or strength training",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Add +10 min deep work (keep cues & blockers)",
                "adsRequired": 2
            },
            {
                "day": 23,
                "title": "Performance & Resilience - Day 23",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "Strength session with +10% volume",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Slightly increase training volume",
                "adsRequired": 2
            },
            {
                "day": 24,
                "title": "Performance & Resilience - Day 24",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "Strength or walk",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "15-min speaking/interview drill (record & review)",
                "adsRequired": 2
            },
            {
                "day": 25,
                "title": "Performance & Resilience - Day 25",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "Strength or walk",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Strict morning detox block: no phone until deep work done",
                "adsRequired": 2
            },
            {
                "day": 26,
                "title": "Performance & Resilience - Day 26",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "Strength or walk",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Add 20-min reading wind-down (devices off 60 min pre-sleep)",
                "adsRequired": 2
            },
            {
                "day": 27,
                "title": "Performance & Resilience - Day 27",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "Strength or walk",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Run 2-hr monk-mode sprint: single task, door closed",
                "adsRequired": 2
            },
            {
                "day": 28,
                "title": "Weekly Review - Day 28",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "Strength or walk",
                    "Journal AM/PM + weekly review",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Schedule next month's default timetable as calendar blocks",
                "adsRequired": 2
            },
            {
                "day": 29,
                "title": "Consolidation - Day 29",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "30 min training/walk",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Full practice day: hit all minimums",
                "adsRequired": 2
            },
            {
                "day": 30,
                "title": "Consolidation - Day 30",
                "coreHabits": [
                    "Plan tomorrow tonight (hour-by-hour)",
                    "90 min deep work before social media",
                    "30 min training/walk",
                    "Journal AM/PM",
                    "Follow detox window rules",
                    "Sleep in fixed window"
                ],
                "upgradeHabit": "Write future-self letter, update blockers, lock routine",
                "adsRequired": 2
            }
        ];

        this.currentDay = 1;
        this.progress = this.loadProgress();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderCurrentDay();
        this.updateProgress();
        this.renderCalendar();
        this.updateStats();
    }

    setupEventListeners() {
        // Navigation tabs
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchTab(e.target.dataset.tab);
            });
        });

        // Day navigation
        document.getElementById('prevDay').addEventListener('click', () => {
            if (this.currentDay > 1) {
                this.currentDay--;
                this.renderCurrentDay();
                this.updateProgress();
            }
        });

        document.getElementById('nextDay').addEventListener('click', () => {
            if (this.currentDay < 30) {
                this.currentDay++;
                this.renderCurrentDay();
                this.updateProgress();
            }
        });

        // Day actions
        document.getElementById('completeDay').addEventListener('click', () => {
            this.showConfirmationModal();
        });

        document.getElementById('resetDay').addEventListener('click', () => {
            this.resetCurrentDay();
        });

        // Modal actions
        document.getElementById('confirmComplete').addEventListener('click', () => {
            this.completeCurrentDay();
            this.hideConfirmationModal();
        });

        document.getElementById('cancelComplete').addEventListener('click', () => {
            this.hideConfirmationModal();
        });

        // Close modal on background click
        document.getElementById('confirmationModal').addEventListener('click', (e) => {
            if (e.target.id === 'confirmationModal') {
                this.hideConfirmationModal();
            }
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        // Update tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');

        // Update specific tab content
        if (tabName === 'progress') {
            this.updateStats();
        } else if (tabName === 'calendar') {
            this.renderCalendar();
        }
    }

    renderCurrentDay() {
        const dayData = this.habitData[this.currentDay - 1];
        
        // Update day info
        document.getElementById('dayTitle').textContent = dayData.title;
        document.getElementById('dayNumber').textContent = this.currentDay;
        document.getElementById('currentDay').textContent = this.currentDay;

        // Update navigation buttons
        document.getElementById('prevDay').disabled = this.currentDay === 1;
        document.getElementById('nextDay').disabled = this.currentDay === 30;

        // Render core habits
        this.renderCoreHabits(dayData.coreHabits);

        // Render upgrade habit
        this.renderUpgradeHabit(dayData.upgradeHabit);

        // Render ads section
        this.renderAdsSection(dayData.adsRequired);

        // Update day completion status
        this.updateDayCompletionStatus();
    }

    renderCoreHabits(habits) {
        const container = document.getElementById('coreHabits');
        container.innerHTML = '';

        habits.forEach((habit, index) => {
            const habitElement = document.createElement('div');
            habitElement.className = 'habit-item';
            habitElement.dataset.habitIndex = index;

            const isCompleted = this.progress[this.currentDay]?.coreHabits?.[index] || false;
            if (isCompleted) {
                habitElement.classList.add('completed');
            }

            habitElement.innerHTML = `
                <span class="habit-text">${habit}</span>
                <div class="habit-checkbox">
                    ${isCompleted ? '<i class="fas fa-check"></i>' : ''}
                </div>
            `;

            habitElement.addEventListener('click', () => {
                this.toggleHabit(index);
            });

            container.appendChild(habitElement);
        });
    }

    renderUpgradeHabit(upgradeHabit) {
        const container = document.getElementById('upgradeHabit');
        const isCompleted = this.progress[this.currentDay]?.upgradeHabit || false;
        
        container.innerHTML = `
            <div class="upgrade-habit ${isCompleted ? 'completed' : ''}" id="upgradeHabitItem">
                <span class="habit-text">${upgradeHabit}</span>
                <div class="habit-checkbox">
                    ${isCompleted ? '<i class="fas fa-check"></i>' : ''}
                </div>
            </div>
        `;

        document.getElementById('upgradeHabitItem').addEventListener('click', () => {
            this.toggleUpgradeHabit();
        });
    }

    renderAdsSection(adsRequired) {
        const container = document.getElementById('adsSection');
        const countElement = document.getElementById('adsCount');
        
        if (adsRequired > 0) {
            container.style.display = 'block';
            countElement.textContent = adsRequired;
        } else {
            container.style.display = 'none';
        }
    }

    toggleHabit(habitIndex) {
        if (!this.progress[this.currentDay]) {
            this.progress[this.currentDay] = {
                coreHabits: [],
                upgradeHabit: false,
                completed: false
            };
        }

        if (!this.progress[this.currentDay].coreHabits) {
            this.progress[this.currentDay].coreHabits = [];
        }

        this.progress[this.currentDay].coreHabits[habitIndex] = 
            !this.progress[this.currentDay].coreHabits[habitIndex];

        this.saveProgress();
        this.renderCurrentDay();
        this.updateProgress();
    }

    toggleUpgradeHabit() {
        if (!this.progress[this.currentDay]) {
            this.progress[this.currentDay] = {
                coreHabits: [],
                upgradeHabit: false,
                completed: false
            };
        }

        this.progress[this.currentDay].upgradeHabit = 
            !this.progress[this.currentDay].upgradeHabit;

        this.saveProgress();
        this.renderCurrentDay();
        this.updateProgress();
    }

    updateDayCompletionStatus() {
        const dayProgress = this.progress[this.currentDay];
        const isCompleted = dayProgress?.completed || false;
        
        const completeBtn = document.getElementById('completeDay');
        if (isCompleted) {
            completeBtn.innerHTML = '<i class="fas fa-check"></i> Day Completed';
            completeBtn.classList.add('completed');
            completeBtn.disabled = true;
        } else {
            completeBtn.innerHTML = '<i class="fas fa-check"></i> Complete Day';
            completeBtn.classList.remove('completed');
            completeBtn.disabled = false;
        }
    }

    showConfirmationModal() {
        document.getElementById('confirmationModal').classList.add('show');
    }

    hideConfirmationModal() {
        document.getElementById('confirmationModal').classList.remove('show');
    }

    completeCurrentDay() {
        if (!this.progress[this.currentDay]) {
            this.progress[this.currentDay] = {
                coreHabits: [],
                upgradeHabit: false,
                completed: false
            };
        }

        this.progress[this.currentDay].completed = true;
        this.saveProgress();
        this.renderCurrentDay();
        this.updateProgress();
        this.updateStats();
    }

    resetCurrentDay() {
        if (this.progress[this.currentDay]) {
            this.progress[this.currentDay] = {
                coreHabits: [],
                upgradeHabit: false,
                completed: false
            };
            this.saveProgress();
            this.renderCurrentDay();
            this.updateProgress();
            this.updateStats();
        }
    }

    updateProgress() {
        const totalDays = 30;
        const completedDays = Object.values(this.progress).filter(day => day.completed).length;
        const progressPercentage = Math.round((completedDays / totalDays) * 100);

        document.getElementById('overallProgress').style.width = `${progressPercentage}%`;
        document.getElementById('progressText').textContent = `${progressPercentage}%`;
    }

    updateStats() {
        const completedDays = Object.values(this.progress).filter(day => day.completed).length;
        const totalHabits = Object.values(this.progress).reduce((total, day) => {
            if (day.coreHabits) {
                total += day.coreHabits.filter(habit => habit).length;
            }
            if (day.upgradeHabit) total += 1;
            return total;
        }, 0);

        const totalPossibleHabits = 30 * 7; // 30 days * 7 habits per day
        const completionRate = totalPossibleHabits > 0 ? Math.round((totalHabits / totalPossibleHabits) * 100) : 0;

        // Calculate streak
        let streak = 0;
        for (let i = 1; i <= 30; i++) {
            if (this.progress[i]?.completed) {
                streak++;
            } else {
                break;
            }
        }

        document.getElementById('streakCount').textContent = streak;
        document.getElementById('completedHabits').textContent = totalHabits;
        document.getElementById('completionRate').textContent = `${completionRate}%`;
        document.getElementById('daysCompleted').textContent = completedDays;
    }

    renderCalendar() {
        const container = document.getElementById('calendarGrid');
        container.innerHTML = '';

        this.habitData.forEach(dayData => {
            const dayElement = document.createElement('div');
            dayElement.className = 'calendar-day';
            
            const dayProgress = this.progress[dayData.day];
            let statusClass = 'not-started';
            
            if (dayProgress?.completed) {
                statusClass = 'completed';
            } else if (dayProgress && (dayProgress.coreHabits?.some(h => h) || dayProgress.upgradeHabit)) {
                statusClass = 'partial';
            }

            dayElement.classList.add(statusClass);

            const completedHabits = dayProgress?.coreHabits?.filter(h => h).length || 0;
            const totalHabits = dayData.coreHabits.length + 1; // +1 for upgrade habit

            dayElement.innerHTML = `
                <div class="day-title">Day ${dayData.day}: ${dayData.title}</div>
                <div class="day-habits">${completedHabits}/${totalHabits} habits completed</div>
                <div class="day-upgrade">${dayData.upgradeHabit}</div>
            `;

            dayElement.addEventListener('click', () => {
                this.currentDay = dayData.day;
                this.switchTab('today');
                this.renderCurrentDay();
                this.updateProgress();
            });

            container.appendChild(dayElement);
        });
    }

    saveProgress() {
        localStorage.setItem('habitStack30_progress', JSON.stringify(this.progress));
    }

    loadProgress() {
        const saved = localStorage.getItem('habitStack30_progress');
        return saved ? JSON.parse(saved) : {};
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new HabitTracker();
    
    // Register Service Worker for PWA functionality
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    }
});
