"""Builds the Dependable Care business card and tri-fold brochure as HTML.

Facts (phone, address, email...) are read from src/lib/site.js so print and
web never disagree. Run:  python print/build.py && node print/render.js
Output: print/out/*.html, then render.js writes the PDFs and PNG previews.
"""

import base64
import io
import os
import re
from pathlib import Path

import qrcode
import qrcode.image.svg

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "print" / "out"

# BLEED=0.125 renders the print-shop version: artwork runs 1/8in past every
# trim edge so trimming can never leave a white sliver. BLEED=0 is trim size,
# handy for on-screen review. Set with: BLEED=0 python print/build.py
BLEED = float(os.environ.get("BLEED", "0.125"))
SUF = "-bleed" if BLEED else ""
B = f"{BLEED}in"
NB = f"-{BLEED}in"
ICONS = ROOT / "node_modules" / "lucide-react" / "dist" / "esm" / "icons"
IMG = (ROOT / "public" / "images").as_uri()
LOGO = (ROOT / "public" / "assets" / "logo-mark.svg").as_uri()  # vector: stays sharp in print


# ---------- facts from site.js ----------
src = (ROOT / "src" / "lib" / "site.js").read_text(encoding="utf-8")


def field(name, text=src):
    m = re.search(rf'\b{name}:\s*"([^"]*)"', text)
    return m.group(1) if m else None


addr = re.search(r"address:\s*\{(.*?)\}", src, re.S).group(1)
contact = re.search(r"contact:\s*\{(.*?)\}", src, re.S).group(1)
F = {
    "name": field("name"),
    "kind": field("kind"),
    "phone": field("phone"),
    "fax": field("fax"),
    "email": field("email"),
    "url": field("url"),
    "street": field("street", addr),
    "cityline": f'{field("city", addr)}, {field("region", addr)} {field("postal", addr)}',
    "person": field("name", contact),
    "title": field("title", contact),
}
F["web"] = F["url"].replace("https://", "www.").replace("www.www.", "www.")


# ---------- helpers ----------
def icon(name, cls="ico"):
    js = (ICONS / f"{name}.js").read_text(encoding="utf-8")
    node = js[js.index("__iconNode = [") : js.index("];", js.index("__iconNode = ["))]
    parts = []
    for tag, attrs in re.findall(r'\[\s*"(\w+)",\s*\{(.*?)\}\s*\]', node, re.S):
        kv = re.findall(r'(\w+):\s*"([^"]*)"', attrs)
        parts.append(f"<{tag} " + " ".join(f'{k}="{v}"' for k, v in kv if k != "key") + "/>")
    return (
        f'<svg class="{cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" '
        f'stroke-linecap="round" stroke-linejoin="round">{"".join(parts)}</svg>'
    )


def qr_svg(data):
    img = qrcode.make(data, image_factory=qrcode.image.svg.SvgPathImage, border=1)
    buf = io.BytesIO()
    img.save(buf)
    return "data:image/svg+xml;base64," + base64.b64encode(buf.getvalue()).decode()


HEAD = """<!doctype html><html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&family=Young+Serif&display=block" rel="stylesheet">
<style>
:root{--ink:#0f3340;--soft:#46626b;--tide:#1b7f86;--deep:#14656b;--lime:#c6d85b;--mist:#edf2f0;--line:#d3dfda}
*{box-sizing:border-box;margin:0;padding:0}
html,body{-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:'Atkinson Hyperlegible',sans-serif;color:var(--ink)}
.serif{font-family:'Young Serif',Georgia,serif;font-weight:400}
.ico{width:1em;height:1em;display:block}
</style>"""


# ---------- business card: 3.5 x 2 in ----------
card = HEAD + f"""
<style>
@page{{size:{3.5+2*BLEED}in {2+2*BLEED}in;margin:0}}
.card{{width:{3.5+2*BLEED}in;height:{2+2*BLEED}in;overflow:hidden;background:#fff;display:flex;flex-direction:column;padding:{B} {B} 0}}
.band{{background:var(--ink);color:#fff;margin:{NB} {NB} 0;padding:calc(.13in + {B}) calc(.2in + {B}) .11in;text-align:center;position:relative}}
.band:after{{content:"";position:absolute;left:0;right:0;bottom:0;height:.035in;background:linear-gradient(90deg,var(--tide) 50%,var(--lime) 50%)}}
.band h1{{font-size:15.5pt;letter-spacing:.06em;line-height:1.05}}
.band h2{{font-size:8.6pt;letter-spacing:.2em;color:var(--lime);font-weight:700;margin-top:.035in}}
.band .ph{{display:flex;justify-content:space-between;font-size:7.6pt;margin-top:.075in;color:#e8f0ee}}
.band .ph b{{color:#fff}}
.body{{flex:1;display:flex;padding:.11in .2in 0;gap:.1in}}
.who li{{white-space:nowrap}}
.who{{flex:1}}
.who .n{{font-size:10.5pt;white-space:nowrap;padding-bottom:.035in;border-bottom:1.5px solid var(--tide);display:inline-block}}
.who .n span{{color:var(--tide)}}
.who ul{{list-style:none;margin-top:.065in;font-size:7.4pt;line-height:1.55}}
.who li{{display:flex;align-items:center;gap:.05in}}
.who li svg{{width:7.5pt;height:7.5pt;color:var(--tide);flex:none}}
.logo{{width:.84in;flex:none;align-self:center}}
.logo img{{width:100%;display:block}}
.tag{{text-align:center;font-size:7.3pt;color:var(--tide);font-weight:700;padding:.03in 0 calc(.09in + {B});letter-spacing:.02em}}
</style>
<div class="card">
  <div class="band">
    <h1 class="serif">{F['name'].upper()}</h1>
    <h2>{F['kind'].upper()}</h2>
    <div class="ph"><span>Phone &amp; Text: <b>{F['phone']}</b></span>{f"<span>Fax: <b>{F['fax']}</b></span>" if F['fax'] else ""}</div>
  </div>
  <div class="body">
    <div class="who">
      <div class="n serif">{F['person']} <span>|</span> {F['title']}</div>
      <ul>
        <li>{icon('map-pin')}{F['street']}, {F['cityline']}</li>
        <li>{icon('mail')}{F['email']}</li>
        <li>{icon('globe')}{F['web']}</li>
      </ul>
    </div>
    <div class="logo"><img src="{LOGO}" alt=""></div>
  </div>
  <div class="tag">Stability, Recovery and a Path to Independence</div>
</div>
"""


# ---------- brochure: A4 landscape tri-fold, 2 pages ----------
services = [
    ("clock", "24-hour awake staff"), ("pill", "Medication management"), ("clipboard-list", "Treatment plans"),
    ("users", "Skills groups"), ("message-circle", "One-to-one support"), ("chef-hat", "Cooking skills"),
    ("wallet", "Money management"), ("bus", "Transit & appointments"), ("heart-handshake", "Peer & family connection"),
    ("briefcase", "Work & education"), ("utensils", "Three daily meals"), ("bed-double", "Furnished rooms"),
    ("washing-machine", "Laundry"), ("trees", "Outdoor space"), ("shield-check", "Secure setting"),
    ("house", "Transition planning"),
]
why = [
    ("shield-check", "Safe & structured", "Trained staff awake on site 24/7, secure medication storage and a steady daily routine."),
    ("heart-handshake", "Recovery-focused", "Every plan is built around the resident's own goals and strengths, with dignity and respect."),
    ("sprout", "Real-life skills", "Cooking, budgeting, appointments and transit, practiced every day until they stick."),
    ("route", "A plan for what's next", "From day one we work toward supported housing or living independently."),
]
serve = [
    "Adults 18+ living with serious mental illness",
    "People stepping down from a psychiatric hospital",
    "People needing stability while treatment settles",
    "Co-occurring substance use, when working on recovery",
]
contacts = [("phone", "Phone & Text", F["phone"])]
if F["fax"]:
    contacts.append(("printer", "Fax (referral packets)", F["fax"]))
contacts += [("map-pin", "Location", f"{F['street']}, {F['cityline']}"), ("mail", "Email", F["email"]), ("globe", "Website", F["web"])]

brochure = HEAD + f"""
<style>
@page{{size:{11.69+2*BLEED}in {8.27+2*BLEED}in;margin:0}}
.page{{width:{11.69+2*BLEED}in;height:{8.27+2*BLEED}in;padding:{B};overflow:hidden;display:grid;grid-template-columns:repeat(3,1fr);background:#f7faf8;page-break-after:always;position:relative}}
.panel{{position:relative;overflow:hidden}}
h3{{font-family:'Young Serif',serif;font-weight:400;color:var(--ink);font-size:17pt;line-height:1.1}}
h3:after{{content:"";display:block;width:.55in;height:3px;background:var(--lime);margin-top:.08in}}
p,li{{font-size:10pt;line-height:1.5}}
.ph{{background-size:cover;background-position:center}}
/* page 1 */
.collage{{margin:{NB} 0 {NB} {NB};display:grid;grid-template-rows:1.15fr 1fr 1.1fr;height:100%;gap:3px;background:#fff}}
.collage .row{{display:grid;grid-template-columns:1fr 1fr;gap:3px}}
.contact{{padding:.34in .3in 0}}
.contact ul{{list-style:none;margin-top:.2in}}
.contact li{{display:flex;gap:.12in;align-items:flex-start;margin-bottom:.14in}}
.contact li .i{{width:.34in;height:.34in;border-radius:50%;background:var(--tide);color:#fff;display:flex;align-items:center;justify-content:center;flex:none}}
.contact li .i svg{{width:.18in;height:.18in}}
.contact li b{{display:block;font-size:10.5pt}}
.contact li span{{font-size:9.6pt;color:var(--soft)}}
.cta{{margin:.06in -.3in 0;background:var(--tide);color:#fff;border-radius:0 .5in .5in 0;padding:.13in .3in;font-family:'Young Serif',serif;font-size:13pt;width:88%}}
.qr{{display:flex;gap:.16in;align-items:center;margin-top:.2in}}
.qr img{{width:1in;height:1in;background:#fff;padding:.04in;border:1px solid var(--line)}}
.qr b{{font-size:11pt}} .qr p{{font-size:9.4pt;color:var(--soft)}}
.crisis{{margin-top:.18in;background:var(--ink);color:#fff;border-radius:.12in;padding:.12in .16in;font-size:8.8pt;line-height:1.4}}
.crisis b{{color:var(--lime)}}
.cover{{margin:{NB} {NB} {NB} 0;padding-top:{B};background:#fff;display:flex;flex-direction:column}}
.brand{{text-align:center;padding:.26in .2in .16in}}
.brand img{{width:1.1in;display:block;margin:0 auto .06in}}
.brand h1{{font-family:'Young Serif',serif;font-weight:400;font-size:20pt;letter-spacing:.05em;color:var(--ink)}}
.brand h2{{font-size:10.5pt;letter-spacing:.2em;color:var(--tide);font-weight:700;margin-top:.04in}}
.hero{{height:3.35in;position:relative}}
.pill{{position:absolute;left:0;bottom:-.19in;background:var(--lime);color:var(--ink);font-weight:700;padding:.08in .26in .08in .2in;border-radius:0 .3in .3in 0;font-size:10.5pt}}
.intro{{margin:.42in .3in 0;padding-left:.16in;border-left:4px solid var(--tide)}}
.intro h4{{font-family:'Young Serif',serif;font-weight:400;font-size:15pt;color:var(--tide)}}
.intro p{{color:var(--soft);margin-top:.06in}}
.url{{text-align:center;color:var(--tide);font-weight:700;margin-top:auto;padding-bottom:calc(.25in + {B});font-size:10.5pt}}
/* page 2 */
.page.inside{{grid-template-rows:1fr calc(1.5in + {B})}}
.col{{padding:.32in .28in .1in}}
.col + .col{{border-left:1px solid var(--line)}}
.col p{{margin-top:.13in;color:#243f49}}
.col .photo{{height:3.05in;border-radius:.14in;margin-top:.18in}}
.serve{{list-style:none;margin-top:.14in;position:relative}}
.serve li{{padding-left:.26in;position:relative;margin-bottom:.08in;font-size:9.8pt}}
.serve li:before{{content:"";position:absolute;left:.02in;top:.06in;width:.11in;height:.11in;border-radius:50%;background:var(--tide);box-shadow:0 0 0 3px #d6ebe9}}
.why{{margin-top:.12in}}
.why div{{display:flex;gap:.12in;margin-bottom:.11in}}
.why .i{{width:.3in;height:.3in;border-radius:.08in;background:var(--ink);color:var(--lime);display:flex;align-items:center;justify-content:center;flex:none}}
.why .i svg{{width:.17in;height:.17in}}
.why p{{margin:0}}
.why b{{font-size:10.5pt;color:var(--tide)}} .why span{{display:block;font-size:9pt;line-height:1.4;color:#243f49}}
.grid{{display:grid;grid-template-columns:repeat(4,1fr);gap:.1in .04in;margin-top:.2in}}
.grid div{{text-align:center;font-size:8.6pt;line-height:1.25;color:var(--deep)}}
.grid .c{{width:.56in;height:.56in;border-radius:50%;border:1.5px solid var(--tide);display:flex;align-items:center;justify-content:center;margin:0 auto .06in;color:var(--ink);background:#fff}}
.grid .c svg{{width:.27in;height:.27in}}
.bandrow{{grid-column:1/-1;margin:0 {NB} {NB};padding:0 {B} {B};background:var(--ink);color:#fff;display:grid;grid-template-columns:repeat(3,1fr)}}
.bandrow div{{padding:.2in .28in}}
.bandrow h5{{font-family:'Young Serif',serif;font-weight:400;font-size:13pt}}
.bandrow h5:after{{content:"";display:block;width:.45in;height:3px;background:var(--lime);margin-top:.06in}}
.refer{{margin-top:.24in;background:#fff;border:1px solid var(--line);border-radius:.14in;padding:.16in .18in}}
.refer b{{font-family:'Young Serif',serif;font-weight:400;font-size:12.5pt;color:var(--ink)}}
.refer ol{{margin:.08in 0 0 .18in;font-size:9.2pt;line-height:1.5;color:#243f49}}
.refer ol li{{font-size:9.2pt}}
.cphoto{{position:absolute;left:0;right:0;bottom:{NB};height:calc(1.55in + {B})}}
.bandrow p{{font-size:9pt;line-height:1.45;color:#d7e3e0;margin-top:.08in}}
</style>

<div class="page">
  <div class="panel collage">
    <div class="ph" style="background-image:url({IMG}/living-room.jpg)"></div>
    <div class="row"><div class="ph" style="background-image:url({IMG}/kitchen.jpg)"></div><div class="ph" style="background-image:url({IMG}/bedroom.jpg)"></div></div>
    <div class="ph" style="background-image:url({IMG}/garden.jpg)"></div>
  </div>

  <div class="panel contact">
    <h3>CONTACT INFORMATION</h3>
    <ul>{"".join(f'<li><span class="i">{icon(i)}</span><div><b>{k}</b><span>{v}</span></div></li>' for i, k, v in contacts)}</ul>
    <div class="cta">Call to discuss a referral or schedule a tour</div>
    <div class="qr"><img src="{qr_svg(F['url'])}" alt=""><div><b>Scan QR code</b><p>Visit our website for services, photos and how to refer.</p></div></div>
    <div class="cphoto ph" style="background-image:url({IMG}/one-to-one.jpg)"></div>
    <div class="crisis"><b>In crisis?</b> Call or text <b>988</b>, the Suicide &amp; Crisis Lifeline. In an emergency, call <b>911</b>.</div>
  </div>

  <div class="panel cover">
    <div class="brand"><img src="{LOGO}" alt=""><h1>{F['name'].upper()}</h1><h2>{F['kind'].upper()}</h2></div>
    <div class="hero ph" style="background-image:url({IMG}/hero-talk.jpg)"><div class="pill">Stability · Recovery · Independence</div></div>
    <div class="intro"><h4>Stability first. Then the next step.</h4><p>A 24-hour residential treatment facility helping adults living with mental illness stabilize, build life skills and move toward independent living.</p></div>
    <div class="url">{F['web']}</div>
  </div>
</div>

<div class="page inside">
  <div class="col">
    <h3>LIFE AT DEPENDABLE CARE</h3>
    <p>Life at {F['name']} balances structure with respect. Trained staff are awake on site around the clock, and every resident follows an individual treatment plan built with them and their team. Days bring shared meals, skills groups, one-to-one support and time out in the community, all in a calm, home-like setting.</p>
    <div class="photo ph" style="background-image:url({IMG}/group-session.jpg)"></div>
  </div>
  <div class="col">
    <h3>WHO WE SERVE</h3>
    <ul class="serve">{"".join(f"<li>{s}</li>" for s in serve)}</ul>
    <h3 style="margin-top:.2in">WHY CHOOSE US?</h3>
    <div class="why">{"".join(f'<div><span class="i">{icon(i)}</span><p><b>{t}</b><span>{d}</span></p></div>' for i, t, d in why)}</div>
  </div>
  <div class="col">
    <h3>SERVICES &amp; AMENITIES</h3>
    <div class="grid">{"".join(f'<div><span class="c">{icon(i)}</span>{t}</div>' for i, t in services)}</div>
    <div class="refer"><b>How to refer</b><ol><li>Call us to check current openings.</li><li>Fax or securely email the referral packet.</li><li>We screen, then arrange an interview and tour.</li></ol></div>
  </div>
  <div class="bandrow">
    <div><h5>24-Hour Support &amp; Medication</h5><p>Awake staff day and night, daily check-ins, and medications given as prescribed and recorded every time, coordinated with each resident's prescriber and treatment team.</p></div>
    <div><h5>Skills for Independent Living</h5><p>Cooking in a real kitchen, budgeting, laundry, keeping appointments and using transit, plus skills groups on coping, wellness and communication.</p></div>
    <div><h5>Planning the Next Step</h5><p>Referrals from case managers, hospitals and families. Funding through the Oregon Health Plan, county programs or private pay. Discharge planned early with warm handoffs.</p></div>
  </div>
</div>
"""

OUT.mkdir(parents=True, exist_ok=True)
(OUT / f"business-card{SUF}.html").write_text(card, encoding="utf-8")
(OUT / f"brochure{SUF}.html").write_text(brochure, encoding="utf-8")
print(f"wrote business-card{SUF}.html brochure{SUF}.html  (bleed {BLEED}in)")
print("facts:", F)
