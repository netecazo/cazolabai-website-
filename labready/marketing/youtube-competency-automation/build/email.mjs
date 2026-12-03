// Renders the real weekly reminder email (buildDigests) for the demo lab into an inbox-style page.
// Usage: node email.mjs <out.html>
import { writeFileSync } from 'node:fs';
import { buildDigests } from '../../../supabase/functions/competency-reminders/digest.js';

const today = new Date().toISOString().slice(0, 10);
const addDays = n => new Date(Date.parse(today + 'T00:00:00Z') + n * 86400000).toISOString().slice(0, 10);
const staffNames = ['Maria Alvarez', 'Sanjay Patel', 'Ruth Okafor', 'Dana Nguyen', 'Leila Haddad', 'James Chen'];
const staff = staffNames.map((name, i) => ({ id: 's' + i, lab_id: 'L', name, active: true }));
const systems = [
    { id: 'gc', lab_id: 'L', name: 'General chemistry', instrument: 'Roche Cobas Pure c303' },
    { id: 'ia', lab_id: 'L', name: 'Immunoassay', instrument: 'Roche Cobas Pure e402' }
];
const comp = (s, sys, kind, d) => ({ id: s + sys, lab_id: 'L', staff_id: s, test_system_id: sys, kind, due_date: addDays(d), completed_at: null });
const [d] = buildDigests({
    today,
    appUrl: 'https://labreadypro.com/labready/app/',
    labs: [{ id: 'L', name: 'Demo Community Hospital · Core Lab Chemistry' }],
    members: [{ lab_id: 'L', role: 'admin', email: 'supervisor@yourlab.org', display_name: 'Lab Supervisor' }],
    staff, systems,
    competencies: [
        comp('s0', 'gc', 'annual', -9), comp('s1', 'gc', 'annual', -3), comp('s2', 'ia', 'initial', 10),
        comp('s0', 'ia', 'annual', 12), comp('s3', 'gc', 'annual', 12), comp('s1', 'ia', 'annual', 18),
        comp('s4', 'gc', 'annual', 18), comp('s5', 'gc', 'annual', 27)
    ]
});

const page = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
body{margin:0;width:1280px;height:720px;overflow:hidden;background:#eef2f5;font-family:-apple-system,"Segoe UI",Roboto,sans-serif}
.win{position:absolute;left:150px;top:40px;width:980px;height:660px;background:#fff;border-radius:14px;box-shadow:0 20px 60px rgba(11,31,46,.18);overflow:hidden;opacity:0;animation:in .7s ease .2s forwards}
.bar{background:#0b1f2e;color:#fff;padding:14px 22px;font-size:15px;display:flex;gap:10px;align-items:center}
.bar i{width:12px;height:12px;border-radius:50%;background:#ff5f57;display:inline-block}.bar i+i{background:#febc2e}.bar i+i+i{background:#28c840}
.hd{padding:20px 30px 14px;border-bottom:1px solid #dde6ec}
.hd h1{font-size:22px;margin:0 0 8px;color:#0b1f2e}.hd p{margin:2px 0;color:#5f7482;font-size:14px}
.body{padding:20px 30px;transform-origin:top left;transform:scale(1.12)}
.tag{position:absolute;right:40px;top:58px;background:#16a34a;color:#fff;font-weight:700;font-size:14px;padding:6px 12px;border-radius:999px}
@keyframes in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
</style></head><body><div class="win"><div class="bar"><i></i><i></i><i></i>&nbsp; Inbox · Monday, 8:00 AM</div>
<div class="hd"><h1>${d.subject.replace(/</g, '&lt;')}</h1><p>From: LabReady Pro &lt;reminders@labreadypro.com&gt;</p><p>To: supervisor@yourlab.org</p></div>
<span class="tag">Sent automatically every Monday</span>
<div class="body">${d.html}</div></div></body></html>`;
writeFileSync(process.argv[2], page);
console.log(d.subject, d.overdue, d.dueSoon);
