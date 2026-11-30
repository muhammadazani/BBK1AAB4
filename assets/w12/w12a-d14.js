/* W12 player, ported from W12A-D14-ID.html (W12 micro lesson) by tools/port_w12_players.py. */
(function(){
var ROOTS = {"w12-a14-id-p1": "<div class=\"w12-a14-id\" data-p=\"p1\" id=\"w12-a14-id-p1\"><div class=\"w-fallback\"><div style=\"font-family:inherit;font-size:11px;line-height:16px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--w12-79747E);margin:12px 0 6px\">Kode</div><div style=\"font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13.5px;background:var(--w12-F7F2FA);color:var(--w12-1D1B20);border:1px solid rgba(29,27,32,.07);border-radius:12px;padding:10px 0;margin:0 0 8px;overflow-x:auto\"><div style=\"white-space:pre;padding:0 14px;line-height:1.65;margin:0\">kalimat = 'ikan ikan di laut'</div><div style=\"white-space:pre;padding:0 14px;line-height:1.65;margin:0\">frek = {}</div><div style=\"white-space:pre;padding:0 14px;line-height:1.65;margin:0\">for kata in kalimat.split():</div><div style=\"white-space:pre;padding:0 14px;line-height:1.65;margin:0\">    if kata not in frek:</div><div style=\"white-space:pre;padding:0 14px;line-height:1.65;margin:0\">        frek[kata] = 1</div><div style=\"white-space:pre;padding:0 14px;line-height:1.65;margin:0\">    else:</div><div style=\"white-space:pre;padding:0 14px;line-height:1.65;margin:0\">        frek[kata] += 1</div><div style=\"white-space:pre;padding:0 14px;line-height:1.65;margin:0\">print(frek)</div></div><div style=\"font-family:inherit;font-size:11px;line-height:16px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--w12-79747E);margin:12px 0 6px\">Keluaran</div><div style=\"font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:13.5px;background:var(--w12-F3EDF7);color:var(--w12-1D1B20);border-radius:12px;padding:10px 14px;margin:0 0 12px;white-space:pre;line-height:1.55;overflow-x:auto\">{'ikan': 2, 'di': 1, 'laut': 1}</div><p style=\"margin:0 0 12px;color:var(--w12-1D1B20);font-family:inherit;font-size:16px;line-height:24px\">④ Setelah loop, tampilkan hasilnya. 'ikan' muncul dua kali, jadi nilainya 2.</p></div></div>"};
for (var id in ROOTS) { var m = document.getElementById(id + '-mount'); if (m && !m.childElementCount) m.innerHTML = ROOTS[id]; }
})();

(function(){
var R = "w12-a14-id";
if (!document.getElementById(R + "-css")) { var st = document.createElement("style"); st.id = R + "-css"; st.textContent = ".w12-a14-id .w-live{margin:8px 0 18px;outline:none}\n.w12-a14-id .w-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:12px}\n.w12-a14-id .w-card{background:var(--w12-FFFFFF);border:1px solid rgba(29,27,32,.07);border-radius:16px;padding:14px 16px;min-width:0;color:var(--w12-1D1B20);font-family:inherit;box-shadow:0 1px 2px rgba(22,16,40,.04),0 6px 20px -6px rgba(22,16,40,.08)}\n.w12-a14-id .w-lbl{font-size:11px;line-height:16px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--w12-79747E);margin:0 0 6px}\n.w12-a14-id .w-lbl.gap{margin-top:12px}\n.w12-a14-id .w-code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;line-height:1.7;background:var(--w12-F7F2FA);border:1px solid rgba(29,27,32,.07);border-radius:12px;padding:8px 0;overflow-x:auto}\n.w12-a14-id .w-ln{white-space:pre;padding:0 12px 0 9px;border-left:3px solid transparent}\n.w12-a14-id .w-ln.on{background:var(--w12-E8DEF8);border-left-color:var(--w12-6750A4);color:var(--w12-1D192B)}\n.w12-a14-id .w-out{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:12.5px;background:var(--w12-F3EDF7);border-radius:12px;padding:8px 12px;min-height:1.7em;white-space:pre;overflow-x:auto;line-height:1.55}\n.w12-a14-id .w-out.err{background:var(--w12-F9DEDC);color:var(--w12-410E0B)}\n.w12-a14-id .w-vis{min-height:120px}\n.w12-a14-id .w-note{background:linear-gradient(180deg,var(--w12-F7F2FA),var(--w12-FBF9FD));border:1px solid rgba(103,80,164,.10);border-radius:14px;padding:10px 12px;margin:12px 0 10px;line-height:1.5;font-size:14.5px;color:var(--w12-1D1B20)}\n.w12-a14-id .w-note.ask{background:var(--w12-FFE6A8);border-color:transparent;color:var(--w12-3D2E00)}\n.w12-a14-id .w-note b{font-weight:600}\n.w12-a14-id .w-ctrl{display:flex;gap:8px;align-items:center;flex-wrap:wrap}\n.w12-a14-id .w-ctrl button{all:unset;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;height:36px;padding:0 14px;border-radius:12px;font:500 14px/20px inherit;color:var(--w12-1D1B20);background:var(--w12-FFFFFF);border:1px solid rgba(29,27,32,.12);box-shadow:0 1px 2px rgba(22,16,40,.06)}\n.w12-a14-id .w-ctrl button:hover{background:var(--w12-F7F2FA)}\n.w12-a14-id .w-ctrl button.primary{background:linear-gradient(180deg,var(--w12-7A63B8),var(--w12-6750A4));border-color:var(--w12-5B4497);color:#fff;box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 1px 2px rgba(79,55,139,.3),0 4px 10px -2px rgba(103,80,164,.35)}\n.w12-a14-id .w-ctrl button.primary:hover{background:linear-gradient(180deg,var(--w12-8570C2),var(--w12-6E57AD))}\n.w12-a14-id .w-ctrl button:focus-visible{outline:2px solid var(--w12-6750A4);outline-offset:2px}\n.w12-a14-id .w-ctrl button:disabled{opacity:.38;cursor:default;box-shadow:none}\n.w12-a14-id .w-prog{display:flex;align-items:center;gap:10px;margin-top:12px}\n.w12-a14-id .w-pbar{flex:1;height:6px;border-radius:999px;background:var(--w12-ECE6F0);overflow:hidden}\n.w12-a14-id .w-pbar i{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--w12-7F67BE),var(--w12-6750A4));transition:width .25s}\n.w12-a14-id .w-step{font-size:12.5px;color:var(--w12-49454F);white-space:nowrap}\n.w12-a14-id .w-row{display:flex;align-items:flex-start;gap:10px;margin:6px 0;min-width:0}\n.w12-a14-id .w-n{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:600;font-size:12.5px;min-width:52px;text-align:right;padding-top:7px;flex:none;color:var(--w12-1D1B20)}\n.w12-a14-id .w-boxes{display:inline-flex;flex-wrap:wrap;gap:4px;min-width:0}\n.w12-a14-id .w-slot{text-align:center}\n.w12-a14-id .w-cell{min-width:40px;height:32px;line-height:29px;padding:0 6px;border:1.5px solid var(--w12-CAC4D0);background:var(--w12-FFFFFF);border-radius:8px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;box-sizing:border-box;white-space:nowrap}\n.w12-a14-id .w-slot.at .w-cell{background:var(--w12-E8DEF8);border-color:var(--w12-6750A4)}\n.w12-a14-id .w-slot.seen .w-cell{background:var(--w12-F3EDF7);border-color:var(--w12-ECE6F0);color:var(--w12-79747E)}\n.w12-a14-id .w-slot.hit .w-cell{background:var(--w12-D4F4DA);border-color:var(--w12-146C2E);color:var(--w12-0B3D1A)}\n.w12-a14-id .w-idx{font-size:10.5px;color:var(--w12-79747E);line-height:1.5}\n.w12-a14-id .w-count{font-size:12.5px;color:var(--w12-49454F);margin:0 0 8px 74px}\n.w12-a14-id .w-count b{color:var(--w12-6750A4);font-size:15px;font-weight:600}\n.w12-a14-id .w-drawers{display:grid;grid-template-columns:repeat(auto-fill,minmax(88px,1fr));gap:6px;flex:1;min-width:0}\n.w12-a14-id .w-drawer{border:1px solid rgba(29,27,32,.07);background:var(--w12-F7F2FA);border-radius:12px;padding:3px 8px 5px;min-height:44px;box-sizing:border-box;min-width:0}\n.w12-a14-id .w-drawer.at{background:var(--w12-D4F4DA);border-color:var(--w12-146C2E)}\n.w12-a14-id .w-drawer.miss{background:var(--w12-F9DEDC);border-color:var(--w12-B3261E)}\n.w12-a14-id .w-drawer.changed{background:var(--w12-FFE6A8);border-color:var(--w12-7A5900)}\n.w12-a14-id .w-dno{font-size:10.5px;color:var(--w12-79747E);line-height:1.5;font-weight:500}\n.w12-a14-id .w-dcont{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;white-space:normal;overflow-wrap:anywhere;line-height:1.5}\n.w12-a14-id .w-dk{color:var(--w12-4F378B);font-weight:500}\n.w12-a14-id .w-dv{color:var(--w12-7D2950);font-weight:500}\n.w12-a14-id .w-empty{color:var(--w12-B0AAB8)}\n.w12-a14-id .w-probe{display:inline-block;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;background:var(--w12-EADDFF);border-radius:999px;padding:3px 10px;margin:0 0 6px 74px;color:var(--w12-21005D)}\n.w12-a14-id .w-probe.miss{background:var(--w12-F9DEDC);color:var(--w12-410E0B)}\n.w12-a14-id .w-dict{display:flex;flex-direction:column;gap:6px;padding-top:2px;min-width:0;flex:1}\n.w12-a14-id .w-pair{display:flex;align-items:center;flex-wrap:wrap;gap:6px;min-width:0;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px}\n.w12-a14-id .w-key{background:var(--w12-EADDFF);color:var(--w12-21005D);border:1px solid rgba(103,80,164,.25);border-radius:999px;padding:2px 10px;white-space:nowrap}\n.w12-a14-id .w-arr{color:var(--w12-6750A4);font-weight:700}\n.w12-a14-id .w-val{background:var(--w12-FFD8E4);color:var(--w12-31111D);border-radius:8px;padding:2px 9px;white-space:nowrap}\n.w12-a14-id .w-pair.at .w-key{box-shadow:0 0 0 3px rgba(103,80,164,.28)}\n.w12-a14-id .w-pair.changed .w-val,.w12-a14-id .w-pair.changed .w-cell{background:var(--w12-FFE6A8);border-color:var(--w12-7A5900)}\n.w12-a14-id .w-pair .w-cell{height:28px;line-height:25px}\n.w12-a14-id .w-emptydict{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;color:var(--w12-79747E);padding-top:6px}\n.w12-a14-id .w-vars{display:flex;flex-wrap:wrap;gap:6px 14px;margin:0 0 8px}\n.w12-a14-id .w-var{display:inline-flex;align-items:center;gap:6px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px}\n.w12-a14-id .w-var b{font-weight:600;display:inline-block;min-width:64px;text-align:right}\n.w12-a14-id .w-var span{background:var(--w12-F3EDF7);border-radius:999px;padding:2px 10px}"; document.head.appendChild(st); }
var DATA = {"p1": {"code": ["kalimat = 'ikan ikan di laut'", "frek = {}", "for kata in kalimat.split():", "    if kata not in frek:", "        frek[kata] = 1", "    else:", "        frek[kata] += 1", "print(frek)"], "steps": [{"line": 1, "note": "① Siapkan dictionary kosong.", "out": "", "ask": false, "err": false, "vis": {"dict": {"name": "frek", "rows": []}}}, {"line": 2, "note": "② Putaran 1: kata = 'ikan'.", "out": "", "ask": false, "err": false, "vis": {"vars": [["kata", "'ikan'"]], "dict": {"name": "frek", "rows": []}}}, {"line": 4, "note": "③ 'ikan' belum ada (kondisinya True), jadi baris 5: catat dengan nilai 1.", "out": "", "ask": false, "err": false, "vis": {"vars": [["kata", "'ikan'"]], "dict": {"name": "frek", "rows": [["'ikan'", "1"]], "changed": "'ikan'"}}}, {"line": 2, "note": "② Putaran 2: kata = 'ikan'.", "out": "", "ask": false, "err": false, "vis": {"vars": [["kata", "'ikan'"]], "dict": {"name": "frek", "rows": [["'ikan'", "1"]]}}}, {"line": 3, "note": "<b>Tebak dulu:<\/b> 'ikan' sudah ada di frek. Baris mana yang jalan, baris 5 atau baris 7?", "out": "", "ask": true, "err": false, "vis": {"vars": [["kata", "'ikan'"]], "dict": {"name": "frek", "rows": [["'ikan'", "1"]], "at": "'ikan'"}}}, {"line": 6, "note": "③ Sudah ada (kondisinya False), jadi baris 7: tambah 1. Tidak ada entri baru.", "out": "", "ask": false, "err": false, "vis": {"vars": [["kata", "'ikan'"]], "dict": {"name": "frek", "rows": [["'ikan'", "2"]], "changed": "'ikan'"}}}, {"line": 2, "note": "② Putaran 3: kata = 'di'.", "out": "", "ask": false, "err": false, "vis": {"vars": [["kata", "'di'"]], "dict": {"name": "frek", "rows": [["'ikan'", "2"]]}}}, {"line": 4, "note": "③ 'di' belum ada (kondisinya True), jadi baris 5: catat dengan nilai 1.", "out": "", "ask": false, "err": false, "vis": {"vars": [["kata", "'di'"]], "dict": {"name": "frek", "rows": [["'ikan'", "2"], ["'di'", "1"]], "changed": "'di'"}}}, {"line": 2, "note": "② Putaran 4: kata = 'laut'.", "out": "", "ask": false, "err": false, "vis": {"vars": [["kata", "'laut'"]], "dict": {"name": "frek", "rows": [["'ikan'", "2"], ["'di'", "1"]]}}}, {"line": 4, "note": "③ 'laut' belum ada (kondisinya True), jadi baris 5: catat dengan nilai 1.", "out": "", "ask": false, "err": false, "vis": {"vars": [["kata", "'laut'"]], "dict": {"name": "frek", "rows": [["'ikan'", "2"], ["'di'", "1"], ["'laut'", "1"]], "changed": "'laut'"}}}, {"line": 7, "note": "④ Setelah loop, tampilkan hasilnya. 'ikan' muncul dua kali, jadi nilainya 2.", "out": "{'ikan': 2, 'di': 1, 'laut': 1}", "ask": false, "err": false, "vis": {"dict": {"name": "frek", "rows": [["'ikan'", "2"], ["'di'", "1"], ["'laut'", "1"]]}}}]}}, UI = {"code": "Kode", "out": "Keluaran", "prev": "Sebelumnya", "next": "Berikutnya", "reset": "Ulang", "step": "Langkah %d dari %d", "drawer": "laci", "empty": "kosong", "checks": "Pemeriksaan:"};
function esc(s){ return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function boxes(v, at, hit, seen){
  var h = '<div class="w-boxes">';
  for (var i = 0; i < v.length; i++){
    var c = "w-slot"; if (i === hit) c += " hit"; else if (i === at) c += " at"; else if (seen !== undefined && i < seen) c += " seen";
    h += '<div class="' + c + '"><div class="w-cell">' + esc(v[i]) + '</div><div class="w-idx">' + i + '</div></div>';
  }
  return h + '</div>';
}
function listView(L){
  var h = '<div class="w-row"><span class="w-n">' + esc(L.name) + '</span>' + boxes(L.values, L.at, L.hit, L.seen) + '</div>';
  if (L.checks !== undefined) h += '<div class="w-count">' + UI.checks + ' <b>' + L.checks + '</b></div>';
  return h;
}
function drawerView(D){
  var h = D.probe ? '<div class="w-probe' + (D.miss ? ' miss' : '') + '">' + D.probe + '</div>' : '';
  h += '<div class="w-row"><span class="w-n">' + esc(D.name) + '</span><div class="w-drawers">';
  for (var i = 0; i < D.n; i++){
    var it = D.items[i], c = "w-drawer";
    if (i === D.at) c += D.miss ? " miss" : " at"; else if (i === D.changed) c += " changed";
    var inner = !it ? '<span class="w-empty">' + UI.empty + '</span>' :
      (it.length > 1 ? '<span class="w-dk">' + esc(it[0]) + '</span> <span class="w-arr">→</span> <span class="w-dv">' + esc(it[1]) + '</span>' : '<span class="w-dk">' + esc(it[0]) + '</span>');
    h += '<div class="' + c + '"><div class="w-dno">' + UI.drawer + ' ' + i + '</div><div class="w-dcont">' + inner + '</div></div>';
  }
  h += '</div></div>';
  if (D.checks !== undefined) h += '<div class="w-count">' + UI.checks + ' <b>' + D.checks + '</b></div>';
  return h;
}
function dictView(T){
  var h = '<div class="w-row"><span class="w-n">' + esc(T.name) + '</span><div class="w-dict">';
  if (!T.rows.length) h += '<div class="w-emptydict">{ }</div>';
  for (var i = 0; i < T.rows.length; i++){
    var r = T.rows[i], c = "w-pair";
    if (r[0] === T.at) c += " at"; if (r[0] === T.changed) c += " changed";
    var val = (r[1] instanceof Array) ? boxes(r[1]) : '<span class="w-val">' + esc(r[1]) + '</span>';
    h += '<div class="' + c + '"><span class="w-key">' + esc(r[0]) + '</span><span class="w-arr">→</span>' + val + '</div>';
  }
  return h + '</div></div>';
}
function vis(v){
  var h = "";
  if (v.vars) { h += '<div class="w-vars">'; for (var i = 0; i < v.vars.length; i++) h += '<div class="w-var"><b>' + esc(v.vars[i][0]) + '</b><span>' + esc(v.vars[i][1]) + '</span></div>'; h += '</div>'; }
  if (v.lists) for (var j = 0; j < v.lists.length; j++) h += listView(v.lists[j]);
  if (v.dict) h += dictView(v.dict);
  if (v.drawers) h += drawerView(v.drawers);
  return h;
}
function mount(ROOT){
  if (ROOT.getAttribute("data-ready")) return; ROOT.setAttribute("data-ready", "1");
  var P = DATA[ROOT.getAttribute("data-p")], cur = 0, n = P.steps.length;
  var live = document.createElement("div"); live.className = "w-live"; live.tabIndex = 0;
  live.innerHTML = '<div class="w-grid"><div class="w-card"><div class="w-lbl">' + UI.code + '</div><div class="w-code" data-k="code"></div>' +
    '<div class="w-lbl gap">' + UI.out + '</div><div class="w-out" data-k="out"></div></div>' +
    '<div class="w-card"><div class="w-vis" data-k="vis"></div><div class="w-note" data-k="note" aria-live="polite"></div>' +
    '<div class="w-ctrl"><button type="button" data-k="prev">' + UI.prev + '</button><button type="button" class="primary" data-k="next">' + UI.next + '</button>' +
    '<button type="button" data-k="reset">' + UI.reset + '</button></div><div class="w-prog"><div class="w-pbar"><i data-k="bar"></i></div><span class="w-step" data-k="step"></span></div></div></div>';
  ROOT.appendChild(live);
  var fb = ROOT.querySelector(".w-fallback"); if (fb) fb.style.display = "none";
  function $(k){ return live.querySelector('[data-k="' + k + '"]'); }
  function show(){
    var s = P.steps[cur], code = "";
    for (var i = 0; i < P.code.length; i++) code += '<div class="w-ln' + (i === s.line ? ' on' : '') + '">' + (esc(P.code[i]) || "&nbsp;") + '</div>';
    $("code").innerHTML = code;
    $("out").textContent = s.out; $("out").className = "w-out" + (s.err ? " err" : "");
    $("vis").innerHTML = vis(s.vis);
    $("note").innerHTML = s.note; $("note").className = "w-note" + (s.ask ? " ask" : "");
    $("step").textContent = UI.step.replace("%d", cur + 1).replace("%d", n);
    $("bar").style.width = Math.round(100 * (cur + 1) / n) + "%";
    $("prev").disabled = cur === 0; $("next").disabled = cur === n - 1;
  }
  $("next").onclick = function(){ if (cur < n - 1) { cur++; show(); } };
  $("prev").onclick = function(){ if (cur > 0) { cur--; show(); } };
  $("reset").onclick = function(){ cur = 0; show(); };
  live.addEventListener("keydown", function(e){ if (e.key === "ArrowRight") $("next").click(); if (e.key === "ArrowLeft") $("prev").click(); });
  show();
}
var roots = document.querySelectorAll("." + R + "[data-p]");
for (var i = 0; i < roots.length; i++) { try { mount(roots[i]); } catch (e) { var f = roots[i].querySelector(".w-fallback"); if (f) f.style.display = ""; } }
})();
