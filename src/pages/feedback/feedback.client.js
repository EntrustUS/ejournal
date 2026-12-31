// Handled by vite-plugins/feedbackExcel.ts, which appends to feedback.xlsx
var ENDPOINT = '/api/feedback';
var f = document.getElementById('f'), out = document.getElementById('out');
f.addEventListener('change', function () { document.getElementById('issue').hidden = f.elements.type.value !== 'Issue' });
f.onsubmit = async function (e) {
    e.preventDefault(); var d = Object.fromEntries(new FormData(f)); if (d.website) return;
    function viaEmail() { location.href = 'mailto:admin@epaperjournal.com?subject=' + encodeURIComponent(d.type + ': ' + d.subject) + '&body=' + encodeURIComponent(['Area: ' + d.area, 'Rating: ' + (d.rating || '-'), 'Device: ' + (d.device || '-'), 'Reply to: ' + (d.email || '-'), '', d.message].join('\n')); out.textContent = tr('Your email app should open. Press Send there to finish.') }
    var b = f.querySelector('.send'); b.disabled = true; out.textContent = tr('Sending…');
    try { var r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(d) });
        // Static hosting has no endpoint, so fall back to email there
        if ((r.headers.get('content-type') || '').indexOf('application/json') < 0) { viaEmail(); b.disabled = false; return }
        var j = await r.json(); if (!j.ok) throw 0; f.reset(); document.getElementById('issue').hidden = true; out.textContent = tr('Thank you. Your reference is {id}.').replace('{id}', j.id) }
    catch (x) { out.textContent = tr('That didn’t send. Your text is still here, so please try again or email admin@epaperjournal.com.') }
    b.disabled = false
}
