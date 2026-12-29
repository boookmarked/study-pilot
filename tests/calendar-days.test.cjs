// Run with node --test tests/calendar-days.test.cjs
const assert = require("node:assert/strict");
const {readFileSync} = require("node:fs");
const path = require("node:path");
const {test} = require("node:test");
const vm = require("node:vm");

const source = readFileSync(path.join(__dirname, "../assets/js/app.js"), "utf8");

function plannerAt(now) {
    const data = {
        tasks: [{title: "Lab", date: "2026-03-08", priority: "High"}],
        subjects: ["2026-03-09", "2026-03-15", "2026-03-16"].map(exam =>
            ({name: exam, exam, total: 2, completed: 0, difficulty: "Medium"}))
    };
    const stats = {subjectCount: {}, examCount: {}, averageProgress: {}};
    const app = {
        Date: class extends Date {
            constructor(...args) { super(...(args.length ? args : [now])); }
        },
        document: {getElementById: id => stats[id] || null},
        sessionStorage: {getItem: key => key === "loggedIn" ? "true" : null},
        localStorage: {getItem: key => JSON.stringify(data[key]) || null, setItem() {}}
    };
    vm.runInNewContext(source, app);
    app.updateSubjectStats();
    return {app, stats};
}

for (const zone of ["America/Los_Angeles", "Asia/Kolkata", "UTC"]) {
    test("deadlines use the calendar in " + zone, t => {
        const previous = process.env.TZ;
        t.after(() => {
            if (previous === undefined) delete process.env.TZ;
            else process.env.TZ = previous;
        });
        process.env.TZ = zone;
        for (const hour of [0, 23]) {
            const now = new Date(2026, 2, 8, hour, 15);
            const {app, stats} = plannerAt(now);
            const today = new Date(2026, 2, 8);
            const {plan, summary} = app.buildStudyPlan();
            const lab = plan.find(item => item.title === "Lab");
            const exam = plan.find(item => item.title === "2026-03-09");
            assert.equal(app.formatDueLabel(lab.daysRemaining), "Due Today");
            assert.equal(exam.daysRemaining, 1);
            assert.equal(exam.chapterTarget.daysLeft, 1);
            assert.equal(exam.chapterTarget.overduePast, false);
            assert.equal(Number(stats.examCount.textContent), 2);
            assert.equal(summary.upcomingDeadlinesCount, 3);
            assert.equal(app.daysSinceDate("2026-03-07", today), 1);
            assert.equal(app.daysSinceDate("2026-03-08", today), 0);
            assert.equal(app.daysSinceDate(null, today), null);
            assert.equal(lab.score, 132);
            assert.equal(exam.score, 109);
        }

        const autumn = plannerAt(new Date(2026, 10, 1, 23, 30)).app;
        assert.equal(autumn.getDaysRemaining("2026-11-02"), 1);
        assert.equal(autumn.getDaysRemaining("2026-10-31"), -1);
    });
}
