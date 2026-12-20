/* peer_form.js: the ENPM663 peer review form.

   PeerForm.mount(element, options) builds the form in an element. A student rates each teammate and themself on five
   criteria (1 to 5), writes one sentence on what each person contributed, and submits. The form checks that nothing is
   missing, writes the message in the format the instructor reads (one block per teammate, then the student's own block),
   and sends it:

   - options.endpoint (the address of the instructor's Google script): the answers are posted there in a new tab, and
     the script emails the instructor. The student signs in with a UMD account, so the script knows who submitted.
   - no endpoint: the student's own mail program opens with the message written (a mailto link), and a Copy button
     gives the same text.
   - options.demo: nothing is sent; "Preview the email" shows the message (the lecture deck uses this). options.out is an
     element that takes the message, when the page shows it somewhere else than under the form.

   The same file runs on the course site (assignments/peer_review) and inside the L1 interactive deck, which reads it
   from this folder when it is built. The criteria, the scale and the rules are those of the syllabus. */
(function (root) {
  "use strict";
  var CRITERIA = [
    ["Technical contribution", "Wrote, debugged, or tested a meaningful part of the submission."],
    ["Reliability", "Did what they said, when they said. Told the team early when they could not."],
    ["Communication", "Kept the team informed, asked when stuck, answered when asked."],
    ["Understanding", "Can explain any part of the submission, including parts they did not write."],
    ["Collaboration", "Reviewed others' work, helped unblock teammates, handled disagreement well."]];
  var SCALE = "1 = well below what the team needed, 3 = a fair share, 5 = carried more than their share, and did it well";
  var PROJECTS = ["GP1", "GP2", "GP3", "GP4", "Final demo"];
  var MIN_SENTENCE = 20;   /* characters: "Worked hard" does not describe a contribution */
  var uid = 0;

  function el(tag, attrs, text) { var e = document.createElement(tag); for (var k in attrs) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; return e; }
  function busy() { return !!(root.deckIsProbing && root.deckIsProbing()); }   /* the deck presses every button once when it loads */

  function mount(host, opt) {
    opt = opt || {};
    var to = opt.to || "zeidk@umd.edu", course = opt.course || "ENPM663", id = "prf" + (++uid), mates = [];
    host.innerHTML = ""; host.classList.add("prf");
    var form = el("form", {novalidate: "", "aria-label": "Peer review form"}); host.appendChild(form);

    /* the head: project, team, who fills it in */
    var head = el("div", {"class": "prf-head"}); form.appendChild(head);
    function field(labelText, input, wide) { var w = el("label", {"class": "prf-f" + (wide ? " wide" : "")}); w.appendChild(el("span", {}, labelText)); w.appendChild(input); return w; }
    var project = el("select", {name: "project"}); PROJECTS.forEach(function (p) { project.appendChild(el("option", {value: p}, p)); });
    var team = el("input", {type: "text", name: "team", autocomplete: "off", placeholder: "3"});
    var me = el("input", {type: "text", name: "from", autocomplete: "name", placeholder: "First and last name"});
    var mail = el("input", {type: "email", name: "email", autocomplete: "email", placeholder: "you@umd.edu"});
    head.appendChild(field("Project", project)); head.appendChild(field("Team", team));
    head.appendChild(field("Your name", me, true)); head.appendChild(field("Your UMD email", mail, true));
    form.appendChild(el("p", {"class": "prf-scale"}, "Scale: " + SCALE + "."));

    /* one block for a person: five criteria, then one sentence */
    function block(self) {
      var n = ++uid, b = el("fieldset", {"class": "prf-b" + (self ? " self" : "")}), name = null;
      if (self) b.appendChild(el("legend", {}, "Yourself"));
      else { b.appendChild(el("legend", {}, "Teammate")); name = el("input", {type: "text", autocomplete: "off", placeholder: "Teammate's first and last name", "aria-label": "Teammate's name"}); b.appendChild(name); }
      var rows = CRITERIA.map(function (c, k) {
        var row = el("div", {"class": "prf-r", role: "radiogroup", "aria-label": c[0]});
        var lab = el("div", {"class": "prf-c"}); lab.appendChild(el("b", {}, c[0])); lab.appendChild(el("small", {}, c[1])); row.appendChild(lab);
        var opts = el("div", {"class": "prf-o"});
        for (var v = 1; v <= 5; v++) { var l = el("label"), r = el("input", {type: "radio", name: id + "-" + n + "-" + k, value: v}); l.appendChild(r); l.appendChild(el("span", {}, String(v))); opts.appendChild(l); }
        row.appendChild(opts); b.appendChild(row); return row; });
      var what = el("textarea", {rows: "2", placeholder: self ? "What I contributed: one sentence that describes the specific thing" : "What they contributed: one sentence that describes the specific thing", "aria-label": self ? "What I contributed" : "What they contributed"});
      b.appendChild(what);
      if (self) b.appendChild(el("p", {"class": "prf-note"}, "Your rating of yourself is not used in your score. It is compared with what your teammates said."));
      var rec = {el: b, self: self, name: name, rows: rows, what: what,
        values: function () { return rows.map(function (r) { var c = r.querySelector("input:checked"); return c ? +c.value : 0; }); }};
      if (!self) { var rm = el("button", {type: "button", "class": "prf-rm"}, "Remove this teammate");
        rm.addEventListener("click", function (e) { e.stopPropagation(); if (busy() || mates.length <= 1) return; mates.splice(mates.indexOf(rec), 1); b.remove(); sync(); }); b.appendChild(rm); rec.rm = rm; }
      return rec;
    }
    var people = el("div", {"class": "prf-people"}); form.appendChild(people);
    var add = el("button", {type: "button", "class": "prf-add"}, "Add a teammate");
    function sync() { add.hidden = mates.length >= 3; mates.forEach(function (m) { m.rm.hidden = mates.length <= 1; }); }
    function addMate() { var m = block(false); mates.push(m); people.insertBefore(m.el, selfRec.el); sync(); }
    var selfRec = block(true); people.appendChild(selfRec.el);
    addMate(); addMate();   /* a team of three: two teammates */
    add.addEventListener("click", function (e) { e.stopPropagation(); if (busy() || mates.length >= 3) return; addMate(); });
    form.appendChild(add);

    var other = el("textarea", {rows: "2", name: "other", placeholder: "Optional"});
    form.appendChild(field("Anything the instructor should know about how this team worked?", other, true));
    form.appendChild(el("p", {"class": "prf-note"}, "No AI: use your own sentences. Your teammates never see your ratings or your comments."));

    var msg = el("p", {"class": "prf-msg", role: "alert"}); form.appendChild(msg);
    var acts = el("div", {"class": "prf-acts"}); form.appendChild(acts);
    var send = el("button", {type: "submit", "class": "prf-send"}, opt.demo ? "Preview the email" : "Submit");
    acts.appendChild(send);
    var copy = el("button", {type: "button", "class": "prf-copy", hidden: ""}, "Copy the message"); acts.appendChild(copy);
    var out = opt.out || el("pre", {"class": "prf-out", hidden: "", tabindex: "0", "aria-label": "The message"}); if (!opt.out) form.appendChild(out);

    /* the answers, and what is missing in them */
    function collect() {
      return {course: course, project: project.value, team: team.value.trim(), from: me.value.trim(), email: mail.value.trim(),
        teammates: mates.map(function (m) { return {name: m.name.value.trim(), ratings: m.values(), contributed: m.what.value.trim()}; }),
        self: {ratings: selfRec.values(), contributed: selfRec.what.value.trim()}, other: other.value.trim()};
    }
    function missing(d) {
      var bad = [];
      function mark(e, on) { e.classList.toggle("bad", on); if (on) bad.push(e); }
      mark(team, !d.team); mark(me, !d.from); mark(mail, !/^[^@\s]+@([a-z0-9-]+\.)*umd\.edu$/i.test(d.email));
      mates.concat([selfRec]).forEach(function (m, i) { var p = m.self ? d.self : d.teammates[i];
        if (!m.self) mark(m.name, !p.name);
        m.rows.forEach(function (r, k) { mark(r, !p.ratings[k]); });
        mark(m.what, p.contributed.length < MIN_SENTENCE); });
      return bad;
    }
    /* the message, in the syllabus's format: one block per teammate, then the student's own block */
    function message(d) {
      function blockText(title, p, mine) { return ["--- " + title + " ---"].concat(CRITERIA.map(function (c, k) { return c[0] + ": " + p.ratings[k]; }),
        [(mine ? "What I contributed: " : "What they contributed: ") + p.contributed]).join("\n"); }
      var parts = ["Project: " + d.project + "\nTeam: " + d.team + "\nFrom: " + d.from + " <" + d.email + ">"];
      d.teammates.forEach(function (p) { parts.push(blockText(p.name, p, false)); });
      parts.push(blockText(d.from + " (self)", d.self, true));
      parts.push("Anything the instructor should know: " + (d.other || "(nothing)"));
      return {subject: "[" + course + "] " + d.project + " peer evaluation - Team " + d.team, text: parts.join("\n\n")};
    }
    function post(d) {   /* a plain form post in a new tab: the browser carries the student's Google sign-in, which a script request from this page could not */
      var f = el("form", {method: "post", action: opt.endpoint, target: "_blank"}); f.style.display = "none";
      var i = el("input", {type: "hidden", name: "payload"}); i.value = JSON.stringify(d); f.appendChild(i);
      document.body.appendChild(f); f.submit(); f.remove();
    }
    form.addEventListener("submit", function (e) { e.preventDefault(); e.stopPropagation(); if (busy()) return; submit(); });
    function submit() {
      var d = collect(), bad = missing(d);
      if (bad.length) { msg.textContent = "Something is missing or too short. Each marked field needs an answer: a rating for every criterion, a name, and one sentence of at least " + MIN_SENTENCE + " characters on what each person contributed. Use your umd.edu address."; msg.className = "prf-msg bad";
        out.hidden = !opt.out; if (opt.out) out.textContent = ""; copy.hidden = true; if (bad[0].focus && !opt.demo) bad[0].focus(); return; }
      var m = message(d);
      out.textContent = "To: " + to + "\nSubject: " + m.subject + "\n\n" + m.text; out.hidden = false; msg.className = "prf-msg ok";
      if (opt.demo) { msg.textContent = "This is the email the instructor receives."; return; }
      if (opt.endpoint) { post(d); msg.textContent = "Sent in a new tab. Keep that tab's confirmation. The message is shown below for your records."; return; }
      copy.hidden = false;
      msg.textContent = "Your mail program opens with this message. Send it from your UMD address. If no mail program opens, copy the message and send it to " + to + " with the subject shown.";
      root.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(m.subject) + "&body=" + encodeURIComponent(m.text);
    }
    copy.addEventListener("click", function (e) { e.stopPropagation(); if (busy()) return; var t = out.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { copy.textContent = "Copied"; });
      else { var r = document.createRange(); r.selectNodeContents(out); var s = root.getSelection(); s.removeAllRanges(); s.addRange(r); } });
    /* typing in the form stays in the form (the lecture deck listens for keys on the page) */
    ["keydown", "keyup", "keypress"].forEach(function (n) { host.addEventListener(n, function (e) { e.stopPropagation(); }); });
    return {collect: collect, missing: missing, message: message, form: form, submit: submit,
      /* fill(example): put answers in, for the deck's example */
      fill: function (ex) { project.value = ex.project; team.value = ex.team; me.value = ex.from; mail.value = ex.email; other.value = ex.other || "";
        ex.teammates.forEach(function (p, i) { var m = mates[i]; if (!m) return; m.name.value = p.name; set(m, p); }); set(selfRec, ex.self);
        function set(m, p) { m.rows.forEach(function (r, k) { var c = r.querySelector('input[value="' + p.ratings[k] + '"]'); if (c) c.checked = true; }); m.what.value = p.contributed; } },
      clear: function () { form.reset(); out.hidden = true; out.textContent = ""; copy.hidden = true; msg.textContent = ""; msg.className = "prf-msg"; [].forEach.call(form.querySelectorAll(".bad"), function (b) { b.classList.remove("bad"); }); }};
  }
  root.PeerForm = {mount: mount, CRITERIA: CRITERIA, SCALE: SCALE};
})(window);
