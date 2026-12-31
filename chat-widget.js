/* Social Ad Solutions — website chatbot widget.
   How it works (simple):
   1) This file draws the chat box on every page that loads it.
   2) ANSWERS below is the chatbot's knowledge (services, results, price).
   3) Quick buttons + typed questions match keywords and reply instantly.
   4) The lead form sends name/clinic/city/service to WhatsApp 0308-4279032.
   No server or API key needed, so it always works. */
(function () {
  "use strict";
  if (window.__sasChatLoaded) return;
  window.__sasChatLoaded = true;

  var WA = "923084279032";
  var GOLD = "#d6b56d", BLUE = "#176bff", CYAN = "#00d4ff";

  /* ---- KNOWLEDGE: edit these answers to teach the chatbot ---- */
  var ANSWERS = [
    { keys: ["service", "services", "kya karte", "offer", "kaam"],
      text: "We help doctors, clinics and brands grow online:\n• Meta (Facebook + Instagram) ads\n• Content, posts and reels\n• Doctor personal branding\n• Google Business Profile + local SEO\n• Premium clinic websites\n• AI videos and automation\n\nTap WhatsApp below and tell us your clinic or business — we will suggest the right start." },
    { keys: ["result", "results", "proof", "natija", "performance"],
      text: "Real results from our work:\n• 1.4M views in 28 days on a doctor page\n• 59,052 reach on a hospital campaign\n• 42 WhatsApp conversations at Rs 14.63 each\n• Social Ad Solutions on Google: 5.0 stars, 8 reviews\n\nYour results depend on your city, specialty and budget — message us for an honest plan." },
    { keys: ["price", "pricing", "cost", "package", "charges", "fees", "kitna", "rate"],
      text: "Price depends on scope — only ads, only content, or full page management. We do not quote a fixed package without understanding your goals.\n\nSend your clinic name and city on WhatsApp for a free audit and a clear quote." },
    { keys: ["doctor", "clinic", "hospital", "patient", "mareez"],
      text: "For doctors and clinics we build trust before the first visit:\n• Doctor branding and educational content\n• Patient appointment campaigns\n• Google profile so patients find you first\n• Reviews system\n\nWe handle the content, you handle the patients." },
    { keys: ["google", "gmb", "profile", "maps", "seo", "local"],
      text: "Yes — we set up and manage Google Business Profiles: correct category, services, photos, posts, reviews and Call button, so patients searching on Google find your clinic first." },
    { keys: ["video", "reel", "reels", "content"],
      text: "We make premium doctor and clinic videos — hook in the first seconds, clear message, strong call to action — for Facebook, Instagram and LinkedIn." },
    { keys: ["website", "site", "web"],
      text: "We build premium, fast clinic and business websites that work on mobile and desktop, with WhatsApp booking buttons." },
    { keys: ["contact", "whatsapp", "number", "call", "phone", "rabta"],
      text: "You can reach Rizwan Ashraf, Founder of Social Ad Solutions, on WhatsApp: 0308-4279032. Tap the green button below to start." },
    { keys: ["hello", "hi", "salam", "assalam"],
      text: "Assalam-o-Alaikum! Welcome to Social Ad Solutions. Ask me about services, results or price — or tap a button below." }
  ];
  var FALLBACK = "Good question — Rizwan can answer that properly on WhatsApp: 0308-4279032. Tap the green button, or ask me about services, results or price.";

  var CSS = [
    "#sas-chat-btn{position:fixed;right:20px;bottom:20px;z-index:99990;width:62px;height:62px;border-radius:50%;border:2px solid " + GOLD + ";background:#0a1220;cursor:pointer;padding:0;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.45)}",
    "#sas-chat-btn img{width:100%;height:100%;object-fit:cover;display:block}",
    "#sas-chat-panel{position:fixed;right:20px;bottom:92px;z-index:99990;width:364px;max-width:calc(100vw - 28px);height:540px;max-height:calc(100vh - 120px);background:#0a1220;border:1px solid rgba(255,255,255,.14);border-radius:18px;display:none;flex-direction:column;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.55);font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}",
    "#sas-chat-panel.open{display:flex}",
    "#sas-chat-head{padding:14px 16px;display:flex;align-items:center;gap:10px;background:linear-gradient(135deg," + BLUE + ",#0a2a66);color:#fff}",
    "#sas-chat-head img{width:38px;height:38px;border-radius:50%;object-fit:cover;border:2px solid " + GOLD + "}",
    "#sas-chat-title{font-weight:700;font-size:15px}#sas-chat-sub{font-size:12px;opacity:.85}",
    "#sas-chat-close{margin-left:auto;background:none;border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1}",
    "#sas-chat-msgs{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}",
    ".sas-msg{max-width:86%;padding:10px 13px;border-radius:14px;font-size:14px;line-height:1.5;white-space:pre-line;word-wrap:break-word}",
    ".sas-msg.bot{background:#16263f;color:#f4f8ff;align-self:flex-start;border-bottom-left-radius:4px}",
    ".sas-msg.user{background:linear-gradient(135deg," + GOLD + ",#b8933f);color:#14100a;align-self:flex-end;border-bottom-right-radius:4px;font-weight:600}",
    "#sas-chat-quick{display:flex;flex-wrap:wrap;gap:7px;padding:0 14px 10px}",
    ".sas-quick{background:#132238;color:" + CYAN + ";border:1px solid rgba(0,212,255,.4);border-radius:999px;padding:7px 12px;font-size:13px;cursor:pointer}",
    ".sas-quick:hover{background:#1a3153}",
    "#sas-chat-form{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(255,255,255,.1)}",
    "#sas-chat-input{flex:1;background:#101d31;border:1px solid rgba(255,255,255,.14);border-radius:12px;color:#fff;padding:11px 12px;font-size:14px;outline:none;min-width:0}",
    "#sas-chat-send{background:linear-gradient(135deg," + BLUE + "," + CYAN + ");border:none;border-radius:12px;color:#fff;font-weight:700;padding:0 16px;cursor:pointer}",
    ".sas-wa{display:block;margin:0 14px 12px;background:#25d366;color:#062b16;font-weight:700;text-align:center;padding:12px;border-radius:12px;text-decoration:none;font-size:14px}",
    ".sas-lead{display:flex;flex-direction:column;gap:8px;background:#101d31;border:1px solid rgba(214,181,109,.45);border-radius:14px;padding:12px;align-self:stretch}",
    ".sas-lead input{background:#0a1220;border:1px solid rgba(255,255,255,.16);border-radius:10px;color:#fff;padding:10px 12px;font-size:14px;outline:none}",
    ".sas-lead button{background:#25d366;border:none;border-radius:10px;color:#062b16;font-weight:700;padding:11px;cursor:pointer;font-size:14px}"
  ].join("\n");

  function el(tag, cls, text) {
    var d = document.createElement(tag);
    if (cls) d.className = cls;
    if (text !== undefined) d.textContent = text;
    return d;
  }

  function init() {
    var style = el("style"); style.textContent = CSS; document.head.appendChild(style);

    var btn = el("button"); btn.id = "sas-chat-btn";
    btn.setAttribute("aria-label", "Chat with Social Ad Solutions");
    btn.innerHTML = '<img src="/chat-avatar.png" alt="Chat with us">';
    btn.onerror = function () { btn.textContent = "Chat"; btn.style.color = GOLD; };

    var panel = el("div"); panel.id = "sas-chat-panel";
    panel.innerHTML =
      '<div id="sas-chat-head"><img src="/chat-avatar.png" alt=""><div>' +
      '<div id="sas-chat-title">Social Ad Solutions</div>' +
      '<div id="sas-chat-sub">Online — replies instantly</div></div>' +
      '<button id="sas-chat-close" aria-label="Close chat">&times;</button></div>' +
      '<div id="sas-chat-msgs"></div><div id="sas-chat-quick"></div>' +
      '<a class="sas-wa" target="_blank" rel="noopener" href="https://wa.me/' + WA +
      '?text=' + encodeURIComponent("Assalam-o-Alaikum, I want to grow my clinic/business with Social Ad Solutions.") +
      '">Chat on WhatsApp — 0308-4279032</a>' +
      '<form id="sas-chat-form"><input id="sas-chat-input" type="text" placeholder="Ask about services, results, price..." autocomplete="off" maxlength="300">' +
      '<button id="sas-chat-send" type="submit">Send</button></form>';

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    var msgs = panel.querySelector("#sas-chat-msgs");
    var quick = panel.querySelector("#sas-chat-quick");
    var form = panel.querySelector("#sas-chat-form");
    var input = panel.querySelector("#sas-chat-input");
    var greeted = false;

    function addMsg(text, who) {
      var m = el("div", "sas-msg " + who, text);
      msgs.appendChild(m); msgs.scrollTop = msgs.scrollHeight;
      return m;
    }

    function answer(q) {
      var s = " " + q.toLowerCase() + " ";
      for (var i = 0; i < ANSWERS.length; i++) {
        for (var j = 0; j < ANSWERS[i].keys.length; j++) {
          if (s.indexOf(ANSWERS[i].keys[j]) !== -1) return ANSWERS[i].text;
        }
      }
      return FALLBACK;
    }

    function ask(q) {
      addMsg(q, "user");
      setTimeout(function () { addMsg(answer(q), "bot"); }, 350);
    }

    function leadForm() {
      addMsg("Free audit chahiye? Apni detail likho, WhatsApp par bhej dunga:", "bot");
      var box = el("div", "sas-lead");
      box.innerHTML =
        '<input placeholder="Your name" id="sas-lead-name">' +
        '<input placeholder="Clinic / business name" id="sas-lead-clinic">' +
        '<input placeholder="City" id="sas-lead-city">' +
        '<input placeholder="Service needed (ads, content, Google...)" id="sas-lead-service">' +
        '<button type="button">Send on WhatsApp</button>';
      msgs.appendChild(box); msgs.scrollTop = msgs.scrollHeight;
      box.querySelector("button").addEventListener("click", function () {
        var v = function (id) { return box.querySelector(id).value.trim(); };
        var text = "Assalam-o-Alaikum, I want a free audit.\nName: " + v("#sas-lead-name") +
          "\nClinic/Business: " + v("#sas-lead-clinic") + "\nCity: " + v("#sas-lead-city") +
          "\nService: " + v("#sas-lead-service");
        window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(text), "_blank");
        addMsg("Shukriya! WhatsApp khul gaya hai — wahan Send dabana hai.", "bot");
      });
    }

    [["Services", function () { ask("What services do you offer?"); }],
     ["Results", function () { ask("Show me your results"); }],
     ["Price", function () { ask("What is your price?"); }],
     ["Free Audit", leadForm]
    ].forEach(function (pair) {
      var b = el("button", "sas-quick", pair[0]);
      b.type = "button";
      b.addEventListener("click", pair[1]);
      quick.appendChild(b);
    });

    btn.addEventListener("click", function () {
      panel.classList.toggle("open");
      if (panel.classList.contains("open") && !greeted) {
        greeted = true;
        addMsg("Assalam-o-Alaikum! Main Social Ad Solutions ka assistant hun.\nDoctors, clinics aur brands ko online grow karne mein madad karta hun.\nNeeche button dabao ya sawal likho.", "bot");
      }
      if (panel.classList.contains("open")) input.focus();
    });
    panel.querySelector("#sas-chat-close").addEventListener("click", function () {
      panel.classList.remove("open");
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = input.value.trim();
      if (!q) return;
      input.value = "";
      ask(q);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else { init(); }
})();
