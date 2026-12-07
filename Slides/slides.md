---
theme: default
title: AI & DevOps Workshop
titleTemplate: '%s | B&R Industrial Automation'
author: B&R Industrial Automation
colorSchema: light
aspectRatio: 16/9
canvasWidth: 1280
transition: slide-left
duration: 150min
timer: countdown
drawings:
  enabled: true
  persist: false
fonts:
  sans: IBM Plex Sans
  serif: Barlow Condensed
  mono: IBM Plex Mono
  provider: google
exportFilename: ai-devops-workshop
defaults:
  layout: default
layout: center
class: workshop-cover
---

<div class="workshop-cover-logos" v-motion :initial="{ opacity: 0, y: -18 }" :enter="{ opacity: 1, y: 0 }">
  <img class="workshop-logo-br" src="/br-logo.svg" alt="B&R Industrial Automation">
  <i aria-hidden="true"></i>
  <img class="workshop-logo-lego" src="/lego-logo.svg" alt="LEGO">
</div>

<h1 class="workshop-cover-title" v-motion :initial="{ opacity: 0, y: 18 }" :enter="{ opacity: 1, y: 0, transition: { delay: 200 } }">AI &amp; DevOps <span class="accent">Workshop</span></h1>

<div class="cover-event workshop-cover-date" v-motion :initial="{ opacity: 0 }" :enter="{ opacity: 1, transition: { delay: 400 } }">
  <span>08 DECEMBER 2026</span><span>B&amp;R × LEGO</span>
</div>

---
layout: default
class: agenda-slide dark-slide
---

<div class="kicker">TODAY · AGENDA</div>

<div class="agenda-layout">
  <div class="agenda-intro" v-motion :initial="{ opacity: 0, x: -24 }" :enter="{ opacity: 1, x: 0 }">
    <h1>AI & DevOps<br><span class="accent">Workshop</span></h1>
    <p class="agenda-lead">Five topics: open discussion, a presentation, two demos and a discussion of the template project.</p>
    <div class="agenda-event-mark">
      <span>08</span>
      <div><b>DECEMBER 2026</b><small>B&R INDUSTRIAL AUTOMATION × LEGO</small></div>
    </div>
  </div>

  <div class="agenda-timeline" v-motion :initial="{ opacity: 0, x: 28 }" :enter="{ opacity: 1, x: 0, transition: { delay: 220 } }">
    <div class="agenda-row is-session">
      <span class="agenda-no">01</span><i aria-hidden="true"></i><div><b>Open discussion</b><small>AI · DevOps · test · deployment</small></div>
    </div>
    <div class="agenda-row is-session">
      <span class="agenda-no">02</span><i aria-hidden="true"></i><div><b>The workflow is your bottleneck</b><small>Presentation</small></div>
    </div>
    <div class="agenda-row is-session">
      <span class="agenda-no">03</span><i aria-hidden="true"></i><div><b>Software factory</b><small>Demo</small></div>
    </div>
    <div class="agenda-row is-session">
      <span class="agenda-no">04</span><i aria-hidden="true"></i><div><b>ICM GitHub</b><small>Demo</small></div>
    </div>
    <div class="agenda-row is-session">
      <span class="agenda-no">05</span><i aria-hidden="true"></i><div><b>Template project</b><small>Discussion</small></div>
    </div>
  </div>
</div>

---
layout: default
class: open-discussion-slide dark-slide
---

<div class="kicker">AGENDA 01 · OPEN DISCUSSION</div>

# Open <span class="accent">discussion</span>

<div class="open-discussion-grid">
  <div v-click><span>01</span><b>Bruger I AI? Hvordan? Workflows?</b></div>
  <div v-click><span>02</span><b>Problemer med AI? Hvad virker og hvad virker ikke?</b></div>
  <div v-click><span>03</span><b>DevOps</b></div>
  <div v-click><span>04</span><b>Test-environment? (PowerShell, pytest eller lign.)</b></div>
  <div v-click><span>05</span><b>VM, buildserver til CI/CD? Kan vi få det i LEGO?</b></div>
  <div v-click><span>06</span><b>Deployment – hvad er der i dag? EMMA devices i fremtiden?</b></div>
  <div v-click><span>07</span><b>Support Agent – kunne det være fedt med noget lign. i LEGO?</b></div>
</div>

---
layout: default
class: maturity-compare-slide dark-slide
---

<figure class="vibe-coder-visual">
  <img src="/vibe-coder.png" alt="Vibe coder working at an unpredictable bottle line">
</figure>


<!--
Hvor gammelt er Vibe-coding begrebet? (februar 25)

Et fenomen der opstod for snart 2 år siden. Beskriv hvad du vil have og itterer indtil du er tilfreds.

Vibe coding kan være effektivt til læring og prototyper. Vi har selv vibecoded en hel del. Ikke på vores kunders maskiner selvfølgelig ;) Men til hurtige interne værktøjer, til POCs og til fejlfinding er der intet i vejen med bare at give den gas uden en fastlagt og gennemarbejdet process.

Men til rigtige maskiner der skal leve op til en masse krav, er det sjældent en god process i længden.

Når vi sætter det op imod "Agentic Engineering", så er det for at synliggøre, at AI er ikke magi. Vi bliver nødt til at holde det i hånden hele tiden og eje processen. AI Agenter er ikke deterministiske (ligesom mennesker heller ikke er). De har brug for vejledning (i form af guardrailes) og vi har brug for quality gates der tillader at processen må fortsætte kun når vi tillader det.  

Hvis man ikke styrer processen så mister man overblikket.

På en maskine er "det ser rigtigt ud" ikke et successkriterie.
I IT gør det måske ikke så meget om en hjemmeside er nede i 5 min., men i OT er det ikke ligemeget om der kommer metalspåner i appelsinjuicen.

Transition: Så lad os gøre det konkret – med en rigtig maskine, hvor "det ser rigtigt ud" ikke er nok: vores fiktive Orange Juice machine.

-->

---
layout: default
class: navigator-slide problems-slide dark-slide
clicks: 8
---

<div class="kicker">AGENT WORKFLOWS · THE PROBLEMS</div>

# Eight problems <span class="accent">we hit with agents</span>

<SkillProblemList />


<!--
Når agenter skriver koden, rammer vi de samme otte problemer igen og igen. Selvom medellerne bliver bedre og bedre, er der nogle grundlæggende områder hvor enten agenten eller vi fejler.

[click]
<b>P1 Review og validering er stadig flaskehalsen.</b> Det at kode er blevet markant hurtigere, men mennesker skal stadig forstå og godkende softwaren – så leverancen bliver ikke automatisk hurtigere af at bruge AI. 

[click]
<b>P2 Kodebasen bliver rodet.</b> Agenter arbejder taktisk: LLM'er bliver benchmarket på at løse komplekse problemer. Ikke at forbedre omkringliggende arkitektur, med mindre vi beder om det. Når du er færdig, så træd et skridt tilbage og vurder om løsningen er nem at vedligeholde og bygge videre på. 

[click]
<b>P3 Agenter bygger horisontalt.</b> Ét lag ad gangen – intet virker før til sidst, og test og vedligehold bliver sværere. Mennesker har den begrænsning, at vi er rigtigt dårlige til at kontekst switche. Hvis vi får en større opgave som vi skal bryde ned, bliver det typisk i horisontale lag. Først konfigurerer vi alt hardwaren. Så laver vi alt logikken. En studerende laver måske HMI'en, og til sidst binder vi det hele sammen. Først her kan vi begynde at teste, for ingen af komponenterne virker alene. LLM'er har desværre lidt den samme tilgang, selvom de ikke har de samme begrænsninger som den menneskelige hjerne. Vi skal altså bede om at få små, men dybe moduler, der kan testes uafhængigt af hinanden.  

[click]
<b>P4 Forkert intention, grønne tests.</b> Tests skrevet i samme hug som koden deler dens misforståelse. Valideringen kan derfor se fornuftig ud, men vi tester ikke det vi burde.

[click]
<b>P5 Store opgaver rammer dumb zone.</b> Et overfyldt kontekstvindue resulterer i hallucinationer og agenten glemmer hvad der er vigtigt. "Lost in the middle" er et begreb der beskriver at agenten ikke vægter alt kontekst lige højt. Det er især et problem vi støder ind i i OT. Da vores verden er mere lukket og propreitær, er vi langt mere afhængig af kontekst engineering i form af dokumentation, skills og MCP servere der fylder op i vores kontekts og forurener de vigtige budskaber.

[click]
<b>P6 Dårlige beslutninger bliver ikke udfordret.</b> Agenten går med på en svag idé, medmindre man beder den om at sige imod. Igen er LLM'er tunnet til at hjælpe os, IKKE fortælle os at vores ideer er åndsvage. Men det er netop det modspild vi har brug for hvis vi skal udvikle noget der er ud over vores egne kompetencer!

[click]
<b>P7 Agenten kender ikke vores workflow.</b> Vi sætter ikke en praktikant til at commite direkte på main på deres første arbejdsdag. Agenten skal selvfølgelig vide hvordan den skal arbejde og hvad vi forventer af den. 

[click]
<b>P8 Agenten kender ikke vores platform.</b> Den kan ikke finde B&R-information eller bygge, teste og validere PLC-kode. Hvis vi ikke kan lukke loopet, vil agenten gætte istedet for at undersøge fakta, og arbejde i blinde uden at kunne validere den egne løsninger.

transition: De fleste af de her problemer opstår, når vi bare "vibe coder" os igennem. For at gå fra vibe coding til engineering skal agenten have en forbindelse til Automation Studio, Automation Runtime og domæneviden, der kan lukke feedback-loopet.
-->

---
layout: default
class: bridge-slide dark-slide
---

<div class="kicker">THE BRIDGE · 03 MIN</div>

# The Automation Studio<br><span class="accent">Agentic Bridge</span>

<figure class="agentic-bridge-visual" v-motion :initial="{ x: -170, y: 100, scale: 1.45 }" :click-1="{ x: 0, y: 0, scale: 0.76, transition: { duration: 650, ease: 'easeInOut' } }">
  <img src="/agentic-bridge.png" alt="Automation Studio Agentic Bridge">
</figure>

<div class="architecture" v-click v-motion :initial="{ opacity: 0 }" :click-1="{ opacity: 1, transition: { duration: 500 } }">
  <div class="architecture-top">
    <div class="architecture-top-copy">
      <mdi-application-braces-outline />
      <div><b>POPULAR HARNESSES + MODELS</b><small>bring your preferred runtime. API or selfhosted (On-prem or cloud)</small></div>
    </div>
    <div class="architecture-top-logos" role="img" aria-label="GitHub Copilot, Claude Code, Codex and Cursor">
      <span class="harness-logo copilot" title="GitHub Copilot"><simple-icons-githubcopilot aria-hidden="true" /></span>
      <span class="harness-logo claude" title="Claude Code"><simple-icons-claudecode aria-hidden="true" /></span>
      <span class="harness-logo codex" title="Codex"><simple-icons-openai aria-hidden="true" /></span>
      <span class="harness-logo cursor" title="Cursor"><simple-icons-cursor aria-hidden="true" /></span>
    </div>
  </div>
  <div class="architecture-connectors" v-click="2"><i></i><i></i><i></i></div>
  <div class="architecture-pillars" v-click="2">
    <div class="pillar">
      <span>01 · WORKFLOW</span>
      <img class="pillar-bridge-logo" src="/agentic-bridge-logo.png" alt="Agentic Bridge logo">
      <b>Instructions<br>hooks & skills</b>
    </div>
    <div class="pillar">
      <span>02 · KNOWLEDGE</span>
      <img class="pillar-bridge-logo" src="/agentic-bridge-logo.png" alt="Agentic Bridge logo">
      <b>B&amp;R context<br>through MCP</b>
    </div>
    <div class="pillar">
      <span>03 · EXECUTION</span>
      <img class="pillar-bridge-logo" src="/agentic-bridge-logo.png" alt="Agentic Bridge logo">
      <b>AS CLI<br>do + observe</b>
    </div>
  </div>
  <div class="architecture-connectors architecture-lower-connectors" v-click="3"><i></i><i></i><i></i></div>
  <div class="architecture-bases" v-click="3">
    <div class="architecture-base">
      <img class="architecture-base-logo automation-studio-logo" src="/automation-studio-logo.png" alt="Automation Studio logo"><span>Automation Studio</span>
    </div>
    <div class="architecture-base">
      <img class="architecture-base-logo domain-knowledge-logo" src="/domain-knowledge-logo.png" alt="Domain knowledge logo"><span>Domain Knowledge</span>
    </div>
    <div class="architecture-base">
      <img class="architecture-base-logo ar-sim-logo" src="/ar-sim-logo.png" alt="AR / ArSim controller"><span>AR / ArSim</span>
    </div>
  </div>
</div>


<!--
Så hvad kan vi tilbyde for at løse det problem?

Hvis man går ind på linkedin eller åbner vores hjemmeside, så vil man se denne marketingskampagne for: Automation Studio Agentic Bridge. Der er flere der har kontaktet mig og spurgt ind til hvad det er. Det har i forhåbentlig en ide om nu, men selvom det ikke er helt endeligt defineret eller released (AS6.9), så lad os lige gennemgå det.

[CLICK]
Agentic Bridge er integrationen af domæneviden og tools for enhver Agent (altså et hvilket som helst harness med en hvilken som helst model)

[CLICK]
<b>Den består af</b> nogle instruktioner, skills og hooks for at guide agenten med det tekniske arbejde i et AS-Projekt


<b>Den består af</b> en MCP server der kan levere domæneviden til agenten omkring: B&R produkter, Automation Studio, Structured Text, AS-Help, Anonymiserede support tickets, Sales notices, manualer, Release notes osv. Denne MCP server er tilgængelig allerede nu og er den officielle B&R MCP server. 

<b>Den består af et Command Line Interface til Automation Studio</b>: CLI'et har vi bygget her I DK. Først som et uofficielt produkt, men nu som en integreret del af Automation Studio. CLI'et stiller en række funktionaliteter til rådighed for agenten, så den kan bygge projektet, simulerer, læse/skrive variabler, læse logbogen osv. 

Vi tager dem i den rækkefølge: først MCP (viden), så CLI'et (handling) og til sidst guardrails og skills (styring).

[CLICK]
Man er selvfølgelig ikke begrænset til de skills, MCPs og tools der er en del af Agentic Bridge. Man kan selvfølgelig stadig bruge de 1000 vis af skills, MCP-servere og CLI'er der findes, og selvfølgelig lave sine egne, der interfacer den domæneviden, eller de systemer man vil tilgå.

transition: Hvor mange ved hvad en MCP server er?

-->

---
layout: default
class: navigator-slide problems-slide dark-slide
clicks: 1
---

<div class="kicker">AGENT WORKFLOWS · RECAP</div>

# Eight problems <span class="accent">we hit with agents</span>

<SkillProblemList recap :solved="['P8']" />


<!--
Så er vi allerede kommet rigtig langt! ;-)
Lad os lige vende tilbage til de otte problemer fra starten.

[CLICK]
P8 – agenten kender ikke vores platform (og vores domæne) – er løst. Med MCP har agenten B&R-viden, og med AS CLI kan den bygge, simulere og validere PLC-koden selv. Loopet er lukket. 

transition: Jeg mener at vi kan løse de resterende 7 problemer med skills og den måde vi bruger dem på.
-->

---
layout: default
class: skill-compare-slide dark-slide
---

<div class="kicker">AGENT WORKFLOWS · SKILLSETS</div>

# The popular <span class="accent">skillsets</span>

<table class="skill-compare">
  <thead>
    <tr><th>Skillset</th><th>Why popular?</th><th>Good at</th><th>Aimed at</th><th>Solves</th></tr>
  </thead>
  <tbody>
    <tr>
      <td><b>Superpowers</b><small>obra/superpowers · ★ 334k</small></td>
      <td>Works out of the box. Skills trigger automatically on ~15 harnesses.</td>
      <td>Brainstorm → spec → plan → subagent-driven development with strict red/green TDD.</td>
      <td>Developers who want a complete methodology without designing one.</td>
      <td>Agents jumping straight to code and skipping design and tests.</td>
    </tr>
    <tr>
      <td><b>Addy Osmani</b><small>addyosmani/agent-skills · ★ 123k</small></td>
      <td>Clear lifecycle with 10 slash commands: <code>/spec</code> <code>/plan</code> <code>/build</code> <code>/test</code> <code>/review</code> <code>/ship</code>.</td>
      <td>Senior-engineer quality gates. Web performance and accessibility audits.</td>
      <td>Professional web and frontend teams.</td>
      <td>Uneven quality across phases: spec before code, tests are proof.</td>
    </tr>
    <tr>
      <td><b>ECC</b><small>affaan-m/ECC · ★ 318k</small></td>
      <td>Batteries included: agents, skills, hooks, memory and security scanning.</td>
      <td>Context and token optimization, memory across sessions, learning from repeated wins.</td>
      <td>Claude Code power users who want a tuned harness.</td>
      <td>Agents forgetting between sessions and rebuilding the process in every prompt.</td>
    </tr>
    <tr class="is-pick">
      <td><b>Matt Pocock</b><small>mattpocock/skills · ★ 342k</small></td>
      <td>Small, composable and editable. "Real engineering, not vibe coding."</td>
      <td>Grilling, PRD → issues as vertical slices, TDD, diagnosis, deep modules, domain glossary.</td>
      <td>Experienced engineers who want to own the process.</td>
      <td>Misalignment, horizontal building and codebase entropy, without losing control.</td>
    </tr>
    <tr>
      <td><b>gstack</b><small>garrytan/gstack · ★ 143k</small></td>
      <td>Used daily by the Y Combinator CEO. Public evals; skills that lose are deleted.</td>
      <td>A virtual team: idea pushback, review panel, browser QA and shipping PRs with evidence.</td>
      <td>Founders and small teams shipping fast.</td>
      <td>Trusting agent-written code: review, QA and a destructive-command guard.</td>
    </tr>
  </tbody>
</table>

<p class="skill-compare-footnote">GitHub stars, December 2026. Highlighted: the skillset used in this repository.</p>

<!--
Superpowers: Autonomt skillset der ikke kræver meget viden for at bruge. Agenten finder selv ud af at loade de relevante skills, men vi mister kontrollen.

Addy Osmani: Rettet mod web-udvikling og performance optimering. Nemt og overskueligt, men passer ikke så godt til vores principper i automationsbranchen.

ECC: Et komplet harness-setup med memory, hooks og security. Meget at sætte sig ind i, og bedst i Claude Code.

Matt Pocock: Komplet skill-set fra start til slut. Kræver mere viden om software-udviklingsprincipper og AI-agenternes svagheder, men lader os selv styre processen.

gstack: Et "virtuelt team" med roller (review, QA, ship). Fokus på evidens og målbare evals.
-->

---
layout: default
class: mflow-slide dark-slide
---

<div class="status-badge general">MAIN FLOW</div>
<div class="kicker">AGENT WORKFLOWS · 03 MIN</div>

# Skills for <span class="accent">real engineers</span> <a class="mflow-repo" href="https://github.com/mattpocock/skills" target="_blank" rel="noopener noreferrer" aria-label="Open Matt Pocock's skills repo on GitHub"><mdi-github />mattpocock/skills</a>

<div class="mflow-tree">
  <div class="mflow-group" v-click="1">
    <svg class="mflow-wires" viewBox="0 0 1140 460" aria-hidden="true">
      <defs><marker id="mflow-head-a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" /></marker></defs>
      <path d="M150 52 H172" marker-end="url(#mflow-head-a)" />
      <path d="M314 52 H336" marker-end="url(#mflow-head-a)" />
      <path d="M244 104 V150" marker-end="url(#mflow-head-a)" />
      <path class="dashed" d="M169 196 H75 V106" marker-end="url(#mflow-head-a)" />
    </svg>
    <div class="mflow-node plan" style="left: 0; top: 0; width: 150px; height: 104px">
      <span class="mflow-start">IDEA</span>
      <span class="cmd">/grill-with-docs</span>
      <p>Interview until aligned. Writes <b>GLOSSARY + ADRs</b>.</p>
      <small><mdi-alert-circle-outline />Built the wrong thing</small>
    </div>
    <div class="mflow-decision" style="left: 174px; top: 0; width: 140px; height: 104px">
      <b>Settled on paper?</b><small>or must it run first?</small>
    </div>
    <div class="mflow-decision" style="left: 338px; top: 0; width: 150px; height: 104px">
      <b>Bigger than one session?</b><small>fits one smart zone?</small>
    </div>
    <div class="mflow-node detour" style="left: 169px; top: 152px; width: 150px; height: 88px">
      <span class="cmd">/prototype</span>
      <p>Throwaway code answers <b>one question</b>.</p>
      <small><mdi-alert-circle-outline />Guessing at state or UI</small>
    </div>
    <span class="mflow-edge yes" style="left: 317px; top: 34px">YES</span>
    <span class="mflow-edge no" style="left: 251px; top: 116px">NO</span>
    <span class="mflow-wire-label" style="left: 84px; top: 128px">/handoff<br>back</span>
  </div>

  <div class="mflow-group" v-click="2">
    <svg class="mflow-wires" viewBox="0 0 1140 460" aria-hidden="true">
      <defs><marker id="mflow-head-a2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" /></marker></defs>
      <path d="M488 52 H510" marker-end="url(#mflow-head-a2)" />
      <path d="M647 52 H669" marker-end="url(#mflow-head-a2)" />
      <path d="M806 52 H828" marker-end="url(#mflow-head-a2)" />
    </svg>
    <div class="mflow-node plan" style="left: 512px; top: 0; width: 135px; height: 104px">
      <span class="cmd">/to-spec</span>
      <p>Spec in the <b>issue tracker</b>, modules named.</p>
      <small><mdi-alert-circle-outline />Plan lost in chat</small>
    </div>
    <div class="mflow-node plan" style="left: 671px; top: 0; width: 135px; height: 104px">
      <span class="cmd">/to-tickets</span>
      <p><b>Vertical</b> tracer-bullet slices.</p>
      <small><mdi-alert-circle-outline />Layers, no feedback</small>
    </div>
    <div class="mflow-decision" style="left: 830px; top: 0; width: 140px; height: 104px">
      <b>Drive it yourself?</b><small>or orchestrate subagents</small>
    </div>
    <span class="mflow-edge yes" style="left: 490px; top: 34px">YES</span>
  </div>

  <div class="mflow-group" v-click="3">
    <svg class="mflow-wires" viewBox="0 0 1140 460" aria-hidden="true">
      <defs><marker id="mflow-head-w" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" /></marker></defs>
      <path class="dashed" d="M150 -68 H580 V-2" marker-end="url(#mflow-head-w)" />
    </svg>
    <div class="mflow-node detour" style="left: 0; top: -120px; width: 150px; height: 104px">
      <span class="mflow-start">HUGE + FOGGY</span>
      <span class="cmd">/wayfinder</span>
      <p>Map of <b>decision tickets</b>, resolved one at a time.</p>
      <small><mdi-alert-circle-outline />Too foggy to grill</small>
    </div>
    <span class="mflow-wire-label" style="left: 340px; top: -82px">MAP CLEARS &rarr; /to-spec</span>
  </div>

  <div class="mflow-group" v-click="4">
    <svg class="mflow-wires" viewBox="0 0 1140 460" aria-hidden="true">
      <defs><marker id="mflow-head-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" /></marker></defs>
      <path d="M413 104 V150" marker-end="url(#mflow-head-b)" />
      <path d="M970 52 H1062 V150" marker-end="url(#mflow-head-b)" />
      <path d="M900 104 V150" marker-end="url(#mflow-head-b)" />
    </svg>
    <div class="mflow-node build" style="left: 333px; top: 152px; width: 160px; height: 88px">
      <span class="cmd">/implement</span>
      <p>Build it <b>right here</b>, same window.</p>
      <small><mdi-alert-circle-outline />Ceremony for small work</small>
    </div>
    <div class="mflow-node build" style="left: 825px; top: 152px; width: 150px; height: 88px">
      <span class="cmd">/implement-spec</span>
      <p>Task graph, <b>parallel subagents</b>.</p>
      <small><mdi-alert-circle-outline />You as the bottleneck</small>
    </div>
    <div class="mflow-node build" style="left: 985px; top: 152px; width: 155px; height: 88px">
      <span class="cmd">/implement #t1</span>
      <p>One ticket, then <b>/clear</b>.</p>
      <small><mdi-alert-circle-outline />Context rot across tasks</small>
    </div>
    <span class="mflow-edge no" style="left: 420px; top: 116px">NO</span>
    <span class="mflow-edge no" style="left: 907px; top: 116px">NO</span>
    <span class="mflow-edge yes" style="left: 974px; top: 34px">YES</span>
  </div>

  <div class="mflow-group ship" v-click="5">
    <svg class="mflow-wires" viewBox="0 0 1140 460" aria-hidden="true">
      <defs><marker id="mflow-head-c" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L8 4 L0 8 z" /></marker></defs>
      <path d="M413 240 V268 H244 V294" marker-end="url(#mflow-head-c)" />
      <path d="M900 240 V268 H413" />
      <path d="M1062 240 V268 H900" />
      <path d="M319 343 H376" marker-end="url(#mflow-head-c)" />
      <path d="M538 343 H587" marker-end="url(#mflow-head-c)" />
      <path d="M729 343 H778" marker-end="url(#mflow-head-c)" />
      <path d="M930 343 H978" marker-end="url(#mflow-head-c)" />
      <path class="dashed" d="M855 390 V408 H244 V392" marker-end="url(#mflow-head-c)" />
    </svg>
    <div class="mflow-node ship" style="left: 169px; top: 296px; width: 150px; height: 94px">
      <span class="cmd">/tdd</span>
      <p><b>Red &rarr; green &rarr; refactor</b>, one slice at a time.</p>
      <small><mdi-alert-circle-outline />Code that doesn't work</small>
    </div>
    <div class="mflow-node ship" style="left: 378px; top: 296px; width: 160px; height: 94px">
      <span class="cmd">/code-review</span>
      <p><b>Standards</b> + <b>spec</b>, reviewed in parallel.</p>
      <small><mdi-alert-circle-outline />Drift from rules + intent</small>
    </div>
    <div class="mflow-node ship" style="left: 589px; top: 296px; width: 140px; height: 94px">
      <span class="cmd">/pr</span>
      <p><b>Evidence</b> + one- or two-way door.</p>
      <small><mdi-alert-circle-outline />Can't judge the risk</small>
    </div>
    <div class="mflow-decision" style="left: 780px; top: 296px; width: 150px; height: 94px">
      <b>Gates pass?</b><small>CI green + human approves</small>
    </div>
    <div class="mflow-node ship" style="left: 980px; top: 296px; width: 160px; height: 94px">
      <span class="cmd">/retro</span>
      <p>Mistakes become <b>checks</b>.</p>
      <small><mdi-alert-circle-outline />Same mistake twice</small>
    </div>
    <span class="mflow-edge yes" style="left: 943px; top: 325px">YES</span>
    <span class="mflow-edge no" style="left: 862px; top: 394px">NO</span>
    <span class="mflow-wire-label" style="left: 500px; top: 394px">REWORK &middot; BACK TO /tdd</span>
    <span class="mflow-wire-label" style="left: 560px; top: 254px">EVERY PATH &middot; VERIFY + SHIP</span>
  </div>

  <div class="mflow-underneath" v-click="6">
    <span>UNDERNEATH EVERY STEP</span>
    <div><span class="cmd">/domain-modeling</span><b>GLOSSARY.md + ADRs</b></div>
    <div><span class="cmd">/codebase-design</span><b>deep modules, clean seams</b></div>
  </div>
</div>


<!--
Matt Pococks "Skills for real engineers" (https://github.com/mattpocock/skills). Næsten ingen af hans skills handler om et bestemt værktøj – de instruerer agenten i <b>hvordan man arbejder</b>: de gode gamle software-principper, pakket ind som små skills man kan kombinere.

Det her er Matts "main flow" – fra idé til pull request – og for hvert skridt: hvilket problem løser det?

[CLICK]
<b>PLAN-fasen</b> kører i ét sammenhængende context window.

/grill-with-docs: Agenten interviewer dig. Løser misalignment. Samtidig skriver den et GLOSSARY og ADR'er (Architecture Decision Records), så beslutningerne ikke skal diskuteres igen næste gang.

Første beslutning: Kan alle spørgsmål afklares på papir? Hvis ikke – f.eks. en state machine eller en HMI man skal se – så laver man en throwaway /prototype i en separat session, bridged med /handoff.

[CLICK]
Anden beslutning: Er det større end én session – kan det ikke løses inden for én smart zone? Hvis ja: /to-spec lægger planen i issue trackeren, og /to-tickets skærer den op i <b>vertikale slices</b> – tracer bullets gennem hele stakken. Det kommer vi tilbage til om lidt.

En specification eller PRD indeholder selve problemet: <br>
<b>1. Løsningen set fra en brugers synspunkt </b> <br>
<b>2. User stories </b> <br>
<b>3. Implementation descisions og testing descisions </b> <br>
<b>4. Out of scope </b> <br>

En ticket indeholder:<br>
<b>1. Et konkret delelement</b><br>
<b>2. Accept kriterier</b><br>
<b>3. Blokeres af? Hvornår i fasen skal den løses?</b><br>

<b>Make the change easy, then make the easy change!</b>

[CLICK]
Og hvis idéen er så stor, at selve planlægningen ikke kan ske i en session, fordi ukendte beslutninger resulterer i nye retninger, så starter man med /wayfinder i stedet for /grill-with-docs. Den tegner et fælles <b>map (brain storm)</b> af beslutnings-tickets i issue trackeren og løser dem én ad gangen inden man laver en PRD /to-spec of tickets /to-tickets.

[CLICK]
<b>BUILD-fasen</b>: Var svaret nej – det passer i én session – så kan man sagtens gå direkte til /implement i samme vindue. Det kunne man sådanset også inden grill-me hvis det er en meget lille ændring. Ellers får hver ticket et frisk context window, og her er den sidste beslutning: Vil du selv styre udviklingen? Så kører du /implement én ticket ad gangen med /clear eller en ny session imellem. Vil du hellere orkestrere end køre hver ticket selv? Så tager /implement-spec hele spec'en: den læser ticketsene som en task graph, kører implementer-subagenter parallelt på alle tickets, hvis blockers er løst, og samler det på én integration branch.

[CLICK]
<b>VERIFY + SHIP</b>: Uanset hvilken vej man tog, ender alle i samme spor. Alle veje bygger via /tdd – red, green, refactor – og afslutter med /code-review på to akser: følger det vores standarder, og gør det det spec'en siger? (/implement reviewer pr. ticket, /implement-spec kører ét review over hele integration branchen.) /pr former pull requesten med evidens og en vurdering af risikoen: one-way eller two-way door. Så kommer <b>gaten</b>: Er CI grøn, og godkender et menneske? Hvis nej, tilbage til /tdd. Hvis ja, merge. /retro bagefter forbedrer miljøet: mekaniske fejl bliver til deterministiske checks, vurderinger bliver til coding standards.

[CLICK]
Under det hele ligger vokabularet: /domain-modeling holder sproget skarpt og ADR'erne opdaterede. /codebase-design giver dybe moduler med rene seams, som er nemme at teste.

Kilde: https://github.com/mattpocock/skills/blob/main/skills/engineering/ask-matt/SKILL.md

transition: Hvorfor overhovedet en proces? Fordi den hviler på tre søjler, der løser de otte problemer.
-->

---
layout: default
class: factory-slide dark-slide
---

<div class="status-badge demonstrator">DEMO</div>
<div class="kicker">WORKSHOP 02 · WHAT A CLI ENABLES</div>

# The software<br><span class="accent">factory</span>

<p class="factory-subtitle">When Automation Studio is programmable, the whole loop can run on a build server: from issue to pull request.</p>

<SoftwareFactory />

<div class="factory-takeaway" v-click="4">
  <mdi-console-line />
  <strong>A programmatic interface enables automated workflows. <span class="accent">The human still owns the merge.</span></strong>
</div>


<!--
Når Automation Studio kan styres programmatisk, åbner det for noget der rækker ud over en klassisk pipeline.

[CLICK]
Et menneske skriver et issue: hvad er behovet, og hvorfor.

[CLICK]
En build server holder øje med nye issues. Den henter issuet og repoet ned, og en agent går i gang:
Først laver den en plan og poster den på issuet. Planen bygger på fakta, ikke gæt: agenten slår op i AS-Help MCP og B&R Community MCP.
Så kommer en menneskelig gate: Pass. Er planen præcis det vi vil have? Ja: videre. Nej: tilbage til issuet, som vi skærper og sender igennem igen. Først derefter bruger vi tid og tokens på implementeringen.
Agenten implementerer ændringen og skriver tests, guidet af de skills og MCP-servere Lars viste.
Den bygger og tester i ARsim med de samme as-kommandoer, som vi lige har set.
En frisk agent reviewer resultatet op imod issuet.
Fejler noget, looper den: fix, test igen - indtil gates er grønne, eller den stopper og spørger på issuet.

[CLICK]
Resultatet er ikke bare kode, men en pull request med diff, testresultater og logbog som evidens.
Og et menneske beslutter: merge eller send tilbage.

I OT er rammerne vigtige: kun ARsim, ingen transfer til rigtige maskiner, et budget på tid og forsøg, og stop ved usikkerhed.

[CLICK]
Det er Lars' implementation-workflow - bare kørt på en server i stedet for på en laptop.
Det kræver ikke noget nyt værktøj. Det kræver bare, at alt kan køres uden en mus.

Transition:
Let's take an approved pull request through the final CI/CD release pipeline.
-->

---
layout: default
class: devops-cover ai-workshop-cover dark-slide
---

<div class="devops-chapter">04</div>

<div class="kicker">AGENDA 04 · DEMO</div>
<div class="part-label">MADS · HAUKUR</div>

# Demo<br><span class="accent">ICM GitHub</span>

<p class="devops-cover-copy">How ICM runs projects on GitHub: from issue to release.</p>

<div class="devops-spine is-three" v-motion :initial="{ opacity: 0, y: 18 }" :enter="{ opacity: 1, y: 0, transition: { delay: 300 } }">
  <div><span>01</span><b>ISSUE TRACKING</b><small>Plan and follow the work</small></div>
  <i></i>
  <div><span>02</span><b>RELEASE</b><small>Version and ship</small></div>
  <i></i>
  <div><span>03</span><b>MILESTONES</b><small>Group work toward a goal</small></div>
</div>

---
layout: default
class: devops-cover ai-workshop-cover dark-slide
---

<div class="devops-chapter">05</div>

<div class="kicker">AGENDA 05 · DISCUSSION</div>
<div class="part-label">NICKLAS</div>

# Template<br><span class="accent">Project</span>

<p class="devops-cover-copy">Discussion</p>
