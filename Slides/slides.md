---
theme: default
title: The future of automation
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
exportFilename: agentic-engineering
defaults:
  layout: default
layout: center
class: intro-logo-slide
---

<img class="intro-logo" src="/br-logo.svg" alt="B&R Industrial Automation">

---
layout: center
class: intro-image-slide
---

<img class="intro-image" src="/image.png" alt="">

---
layout: cover
---

<img class="cover-image" src="/evolution.png" alt="Evolution from AI assistant to AI agent and agentic AI">
<img class="cover-logo" src="/br-logo.svg" alt="B&R Industrial Automation">

<div class="eyebrow" v-motion :initial="{ opacity: 0, x: -30 }" :enter="{ opacity: 1, x: 0, transition: { delay: 150 } }">
  AI · DEVOPS · AGENTIC ENGINEERING
</div>

<div class="cover-event" v-motion :initial="{ opacity: 0, x: -30 }" :enter="{ opacity: 1, x: 0, transition: { delay: 280 } }">
  <span>02 DEC 2026</span><span>ODENSE</span><span>12.15–14.45</span>
</div>

# The future of<br><span class="accent">automation</span>

<p class="cover-sub" v-motion :initial="{ opacity: 0, y: 18 }" :enter="{ opacity: 1, y: 0, transition: { delay: 450 } }">
  How do we create real value in industrial engineering?
</p>

<div class="bridge-visual" v-motion :initial="{ opacity: 0, y: 24 }" :enter="{ opacity: 1, y: 0, transition: { delay: 700 } }">
  <div class="bridge-node"><span>01</span> IDEA</div>
  <div class="bridge-track"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="bridge-node is-proof"><span>02</span> DEPLOYMENT</div>
</div>

<div class="slide-id">01</div>

<!--
Introduktion af os selv.
Vi har arbejdet med AI de seneste 2,5 år, hvor vi er nu.

Vi har valgt at tale om både AI og DevOps fordi vi <b>ser mange synergier.</b> 
AI tilbyder et helt nyt niveau af produktivitet mens DevOps sikrer kvaliteten. De to ting går hånd i hånd i vores øjne.

Vi fornemmer også at både AI og DevOps er emner der deler vandende. <b>AI er overalt</b>. Det er facinerende hvad det kan bruges til. Der er meget hype og det er helt naturligt at have <b>en sund skepsis</b>. For det er jo trods alt ikke magi!

DevOps introducerer <b>en masse regler og struktur</b>. Nogen ser det som religion, mens andre ser dem som rigide processer der <b>dræber enhver form  for kreativitet og produktivit.</b>

Med konceptet Agentic Engineering vil vi forene dem og forhåbentligt <b>vise det bedste af begge verdener!</b> 

Billedet (Gemini Nov 2025):
2023 - 2024: Året for AI assistenter
2025 - Året for AI Agenter
2026 - Året for Agentic AI
2027 - Året for Proactive AI? Grok Bot, OpenAI dot og Claude Duet. I stedet for HITL bliver det i højere grad HOTL
-->

---
layout: default
class: agenda-slide dark-slide
---

<div class="kicker">TODAY · PRACTICAL INFO</div>

<div class="agenda-layout">
  <div class="agenda-intro" v-motion :initial="{ opacity: 0, x: -24 }" :enter="{ opacity: 1, x: 0 }">
    <h1>AI & DevOps<br><span class="accent">A shared vision.</span></h1>
    <p class="agenda-lead">A practical path from why this matters to how we build trustworthy agentic workflows for industrial engineering.</p>
    <div class="agenda-event-mark">
      <span>02</span>
      <div><b>DECEMBER 2026</b><small>ODENSE · B&R INDUSTRIAL AUTOMATION</small></div>
    </div>
  </div>

  <div class="agenda-timeline" v-motion :initial="{ opacity: 0, x: 28 }" :enter="{ opacity: 1, x: 0, transition: { delay: 220 } }">
    <div class="agenda-row">
      <time datetime="12:15">12.15</time><i aria-hidden="true"></i><div><b>Welcome and introduction</b><small>Why DevOps + Agentic Engineering</small></div>
    </div>
    <div class="agenda-row is-session">
      <time datetime="12:35">12.35</time><i aria-hidden="true"></i><div><b>Agentic Engineering</b><small>Knowledge · tools · guardrails · workflows</small></div>
    </div>
    <div class="agenda-row">
      <time datetime="13:15">13.15</time><i aria-hidden="true"></i><div><b>Break</b><small>15 minutes</small></div>
    </div>
    <div class="agenda-row is-session">
      <time datetime="13:30">13.30</time><i aria-hidden="true"></i><div><b>DevOps in industry</b><small>Version · build · test · release</small></div>
    </div>
    <div class="agenda-row">
      <time datetime="14:15">14.15</time><i aria-hidden="true"></i><div><b>Questions and discussion</b><small>Open floor</small></div>
    </div>
    <div class="agenda-row">
      <time datetime="14:30">14.30</time><i aria-hidden="true"></i><div><b>Break</b><small>Next session at 14.45</small></div>
    </div>
  </div>
</div>

<div class="slide-id">02</div>

<!--
Pressentation af Agendaen. 

Først en kort gennemgang af AI og DevOps. 
Det er ikke alle her der kender koncepterne.

Derefter en mere dybtegående session med Agentic Engineering:
Hvordan kan vi helt nøjagtigt arbejde med AI i den mere industrielle verden hvor systemerne historisk set har været mere lukkede og propreitære?
Det mener vi at vi er på vej til at løse på B&R's platform.


Så har Mads en session om DevOps efter en kort pause:
Han vil forklare om hvad der er muligt med B&R platformen.
Give nogle fede demoer af automatisk test og deployment.

Pause kl. 13.15–13.30 mellem de to workshops. Spørgsmål og diskussion kl. 14.15. Næste oplægsholder starter kl. 14.45.

-->

---
layout: default
class: light-grid
---

<div class="kicker">WHY THIS TALK · 03 MIN</div>

# Just another<br><span class="accent">AI Talk?</span>

<div class="split-verdicts">
  <div class="verdict no" v-click>
    <div class="verdict-head"><mdi-alert-circle-outline /> THE PROBLEMS IN OUR INDUSTRY</div>
    <div class="verdict-row"><b>Proprietary software</b><span>Closed tools and formats the LLM has never seen</span></div>
    <div class="verdict-row"><b>Unknown domain</b><span>OT knowledge is missing from the training data</span></div>
    <div class="verdict-row"><b>A new mindset</b><span>A completely new way of developing OT software</span></div>
  </div>
  <div class="verdict yes" v-click>
    <div class="verdict-head"><mdi-lightbulb-on-outline /> THE QUESTIONS WE WILL ANSWER</div>
    <div class="verdict-row"><b>Learn from IT</b><span>What can we reuse from IT and DevOps?</span></div>
    <div class="verdict-row"><b>Standards</b><span>Does one exist, or do we build our own?</span></div>
    <div class="verdict-row"><b>The future</b><span>Is software dead, or only starting to live?</span></div>
  </div>
</div>

<div class="bottom-statement" v-click>
  Not a talk about AI. <strong>A talk about everything around it.</strong>
</div>

<div class="slide-id">03</div>

<!--

Intro: Er det bare endnu et AI-foredrag? Nej – i dag snakker vi ikke om AI i sig selv, men om alt det der omgiver det. Modellerne er der allerede og de virker fantastisk; udfordringen er at få dem til at virke ligeså fantastisk i vores domæne.

[CLICK]
PROBLEMERNE

- <b>Proprietær software:</b> LLM'erne er ikke trænet i at arbejde med vores software, da det er closed source. Både vores udviklingsmiljø, men også de maskiner der udvikles i det. 

- <b>Ukendt domæneviden (for LLM'en):</b> Det er typisk niche områder. Hvordan en trykmaskine eller en støbemaskine virker er ikke generel viden.

- <b>En helt ny måde at tænke softwareudvikling i OT:</b> Vi er vandt til manuelle processer. Ingen versionsstyring, ingen automatiske tests, ingen rigtig simulering. Vi har den fysiske verden at tage højde for også  

[CLICK]
LØSNINGER

- <b>Hvad kan vi lære fra IT?</b> IT er meget bedre stillet og har derfor et kæmpe forspring. Hvad kan vi adoptere nu hvor maskinerne bliver langt mere teknologiske og en onsite FAT ikke længere er nok til at validere hele maskinen?

- <b>Findes der en standard, eller skal vi udvikle vores egen?</b> I B&R har det måske altid været et af vores mantraer; hvis der findes en standard, så brug den. Det har vi gjort med software arkitektur, hvor vi altid bruger packML og ISA88 til at bryde maskinen ned i mechatroniske enheder og synkronisere dem, men vi bruger også standard OpcUa til kommunikation og PLCopen til både safety og motion. DevOps er på mange måder blevet standarden for AI når det kommer til software udvikling. Derfor vil vi ikke skabe vores egen praksis for brugen af AI. Vi vil kunne integrere standarder og værktøjer der allerede findes og virker!

- <b>Hvad med fremtiden? Er software død, eller er det kun lige begyndt at leve?</b> Mange tror at software kun bliver noget maskiner skriver. Det er måske rigtigt, men AI er bare endnu et abstraktionslag, der gør at vi kan udvikle endnu vildere applikationer. Jeg synes personligt selv, at det er blevet meget sjovere og mere lærerigt at være ingeniør i dag, end det var for 5 år siden. Men det er selvfølgeligt min holdning. Og så er jeg nok glad for at jeg ikke er helt grøn fra universitetet i de her tider, for forventningerne til software har aldrig været højere og tiden til at udvikle dem aldrig været kortere. Så det er en stejl læringskurve der stadig accelererer.  

[CLICK]
Ikke et foredrag om AI – men om alt det omkring det. Stil endelig spørgsmål undervejs.

Transition: Lad os se på, hvordan DevOps og Agentic Engineering supplerer hinanden.
-->

---
layout: default
class: dark-slide loop-slide
---

<div class="kicker">COMPLEMENTARY SYSTEMS · 02 MIN</div>

# DevOps + Agentic<br><span class="accent">Engineering</span>

<div class="loop-compare">
  <div class="loop-linear" v-click>
    <div class="loop-bars">
      <span>Plan</span><i></i>
      <span>Design</span><i></i>
      <span>Build</span><i></i>
      <span>Test</span><i></i>
      <span>Deploy</span><i></i>
      <span>Maintain</span>
    </div>
    <p><b>Traditional DevOps stages.</b> Every step is handled manually</p>
  </div>

  <div class="loop-cycle" v-click>
    <svg viewBox="0 0 300 300">
      <defs>
        <marker id="loopArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--br-orange)" />
        </marker>
      </defs>
      <g class="loop-arrows" fill="none" stroke="var(--br-orange)" stroke-width="3" stroke-linecap="round" marker-end="url(#loopArrow)">
        <path d="M189.3 41.9 A115 115 0 0 1 223.9 61.9" />
        <path d="M263.2 130 A115 115 0 0 1 263.2 170" />
        <path d="M223.9 238.1 A115 115 0 0 1 189.3 258.1" />
        <path d="M110.7 258.1 A115 115 0 0 1 76.1 238.1" />
        <path d="M36.7 170 A115 115 0 0 1 36.7 130" />
        <path d="M76.1 61.9 A115 115 0 0 1 110.7 41.9" />
      </g>
      <circle class="loop-hub" cx="150" cy="150" r="56" />
      <text class="loop-hub-label" x="150" y="145">Agent</text>
      <text class="loop-hub-sub" x="150" y="166">Workflows</text>
      <g class="loop-node">
        <circle cx="150" cy="35" r="31" /><text x="150" y="39">Plan</text>
        <circle cx="249.6" cy="92.5" r="31" /><text x="249.6" y="96.5">Design</text>
        <circle cx="249.6" cy="207.5" r="31" /><text x="249.6" y="211.5">Build</text>
        <circle cx="150" cy="265" r="31" /><text x="150" y="269">Test</text>
        <circle cx="50.4" cy="207.5" r="31" /><text x="50.4" y="211.5">Deploy</text>
        <circle cx="50.4" cy="92.5" r="31" /><text x="50.4" y="96.5">Maintain</text>
      </g>
    </svg>
    <p><b>AI-native DevOps.</b> Humans above the loop instigating, directing and governing.</p>
  </div>
</div>

<div class="signal-callout" v-click>
  <div class="signal-pulse"></div>
  <p>DevOps gives agents rails.<br><strong>Agents make the rails more useful.</strong></p>
</div>

<div class="slide-id">04</div>

<!--
[CLICK]
<b>DevOps er en arbejdsform, hvor softwaren løbende bevæger sig gennem et kredsløb af faser</b> – fra planlægning til drift og tilbage igen. Hver fase stiller krav, der sikrer, at den næste fase lykkes. Noget er automatiseret, f.eks. build og test, men <b>mange trin kræver stadig menneskelig indsats eller godkendelse</b>. Hvis kravene ikke overholdes grundigt, mister processen sin reelle værdi. Derfor kan DevOps virke rigidt og tungt for nogle, selvom det er nødvendigt for at levere høj kvalitet.

[CLICK]

<b>Ved at bringe AI-Agenter ind i din DevOps process er der en masse fordele. AgentOps</b>

0. DevOps bliver et framework til AI der sikrer kvalitet og forudsiglighed. (AI er ligesom mennesker ikke deterministiske). Det er vigtigt, for vi har aldrig kunnet lave en fejl hurtigere end vi kan nu.
1. Agenterne overholder ALTID deres instruktioner i modsætning til mennesker. De er hverken religiøse eller brokker sig over at det er rigidt!
2. Store dele af DevOps processerne kan automaticeres og spare tid.
3. Viden bliver gemt i workflows og ikke i individer
4. Vi har fuld kontrol over processen hvis vi integrerer det smart. Det er et ultimativt krav i OT!

[CLICK]
<b>DevOps bliver altså selve frameworket for AI <br> 
og AI gør frameworket super effektivt!</b>


-->

---
layout: default
class: dark-slide cycletime-slide
---

<div class="kicker">CYCLE TIME · 03 MIN</div>

# Where the time<br><span class="accent">actually goes</span>

<div class="cycle-block" v-click>
  <p class="cycle-head"><b>Without DevOps</b> — no safety net, a variable cost lands after release</p>
  <div class="cycle-track track-nodevops">
    <span>Idea</span>
    <span class="hot">Build</span>
    <span>Deploy</span>
    <span class="bad">Bugfix</span>
  </div>
</div>

<div class="cycle-block" v-click>
  <p class="cycle-head"><b>DevOps before AI</b> — every stage runs at human speed</p>
  <div class="cycle-track track-before">
    <span>Plan</span>
    <span>Design</span>
    <span class="hot">Build</span>
    <span>Test</span>
    <span>Deploy</span>
    <span>Maintain</span>
    <em>reclaimed</em>
  </div>
</div>

<CycleTradeoff v-click />

<div class="slide-id">05</div>

<!--
Lad os prøve at kigge på hvordan investeringen af en persons tid kunne se ud under implementeringen af en ny feature på en maskine:

[CLICK]
<b>Øverst: Uden DevOps:</b> Vi får en request og går i gang med det samme. Det er pisse spændende det her! Hvorfor skulle vi dog kigge på arkitekturen og måske refactor andet kode? Det tør vi slet ikke, der er jo ingen tests! Så hellere fortsætte med lappeløsninger.

Vi bygger længe da specifikationerne ændrer sig konstant og softwaren er blevet kompleks. Måske skulle vi have grebet det smartere an? Men nu er det for sent! 

Tiden er for længst brugt, vi deployer hvad vi har. Der er ingen tests, så fremtidige ændringer kan også ødelægge denne feature.

Regningen kommer efter release som bugfix. Man ved aldrig hvornår man rammer et acceptabelt stadie og prisen er derfor uforudsiglig!

[CLICK]
<b>I midten: Med DevOps:</b> Det er udfra ovenstående at DevOps er en nødvendighed. Men i OT er det ofte for dyrt at implementere til små / mellemstore oneoff projekter. Og alle projekter starter jo som oneoff projekter indtil man bygger maskine nummer 2 :-).   

Ordentlig planlægning og design koster tid, men er hele fundamentet for levering af god kvalitet, samt levering til tiden og uden at vi ødelægger noget andet. 

Bugfix minimeres, og der er allerede vundet tid, samt den endelige kost er mere forudsigelig. Det er tit bare svært at argumentere for den ekstra investering up-front. Man budgeterer ikke med fejl, så selvom alle ved at det er langt billigere at fange dem tidligt (inden de ender i en fysisk maskine), så sparer man det måske væk alligevel.

[CLICK]
<b>Nederst: AgentOps:</b> Investeringen af tid flytter endnu frem i processen. Agenterne har ingen hukommelse eller indforstået viden om "best practise", så man skal være meget mere omhyggelig når man designer sit system. Til gengæld kan man hurtigere prøve noget af, og smide det væk igen hvis det ikke virker, da udviklingen bliver en brøkdel. Måske endda 0 fordi processen ikke blokerer for at man kan lave noget andet imens. 

<b>Den frigjorte tid er ikke nødvendigvis en gratis gevinst</b> - den kan investeres i bedre kontekst, bedre tests og bedre styring og beslutninger. Hvis vi geninvesterer tiden, kan vi får endnu højere kvalitet og samtidigt højere autonomi.

For første gang i lang tid, bliver det muligt at øge kvaliteten markant uden at investere i markant flere ingeniører.

Flere undersøgelser viser dog, at vi ikke bliver markant mere produktive med AI. For selvom vi kan reducere selve kodningen, så har det aldrig været dét der var flaskehalsen. Flaskehalsen har altid ligget i review og validering. Noget der i OT verdenen mest af alt har været en manuel og tung process. 

Shift left tankegangen fra Agile handler om at flytte checks og validering hen som en del af specifikationen. Hvis vi på forhånd ved hvordan vi skal validere en ændring, så ved vores agent også hvordan den skal implementeres, så vores fysiske validering bliver hurtigere og med langt færre fejl. 

Transition: Hvad er forskellen på ChatGPT og en OT- Super Agent?
-->

---
layout: default
class: stack-slide dark-slide
---

<div class="kicker">DEFINITION · 03 MIN</div>

# What is an<br><span class="accent">agent?</span>

<div class="agent-nest">
  <div class="agent-box">
    <span class="nest-tag">AGENT</span>
    <div class="harness-grid">
      <span v-click>instructions</span>
      <span v-click>context</span>
      <span v-click>tools</span>
      <span v-click>memory</span>
      <div class="model-core">
        <b>LLM</b>
        <small>patterns · reasoning</small>
      </div>
      <span v-click>permissions</span>
      <span v-click>logs</span>
      <span v-click>feedback</span>
      <span v-click>approvals</span>
    </div>
    <p class="harness-note" v-click>
      <span>Everything around the model is the <b>harness</b></span>
      <span class="harness-logos" role="img" aria-label="GitHub Copilot, Claude Code, Codex and Cursor">
        <span class="harness-logo copilot" title="GitHub Copilot"><simple-icons-githubcopilot aria-hidden="true" /></span>
        <span class="harness-logo claude" title="Claude Code"><simple-icons-claudecode aria-hidden="true" /></span>
        <span class="harness-logo codex" title="Codex"><simple-icons-openai aria-hidden="true" /></span>
        <span class="harness-logo cursor" title="Cursor"><simple-icons-cursor aria-hidden="true" /></span>
      </span>
    </p>
  </div>
</div>

<div class="record-rail" v-click>
  <mdi-robot-outline />
  <span>AN AGENT IS A MODEL IN A HARNESS</span>
  <small>THINKING, PLANNING & ACTING</small>
</div>

<div class="slide-id">06</div>

<!--
Hvad er en Agent?

Består overordnet af to uafhængige komponenter. 
En LLM (sprogmodel) og et Harness.

Mange ser LLM'en som den magiske komponent der gør hele forskellen. Det er den der løber med al opmærksomheden, men det miljø den arbejder i har en mindst ligeså stor betydning for resultatet.

LLM'erne ændrer sig konstant. I næste uge er det måske en helt anden model, der enten er bedst eller billigst.

LLM'en og Harnesset er derfor uafhangige komponenter hvor vi (for det meste) ingen indflydelse har på selve modellen, men derimod stor indflydelse på det harness hvor den bliver anvendt.

Modellen alene har ingen adgang til Automation Studio, et project, en PLC eller en simulator. Den kan kun arbejde med den context den får, og vurdere hvordan den vil anvende de tools, som dens harness stiller til rådighed. 

Agenten opstår, når modellen kan vælge et tool, kalde det, se resultatet og beslutte næste trin. Harnesset er miljøet rundt om agenten: 

[CLICK]
Instructions: Agent.md. Skills. Hvad skal den kunne. Hvad skal den gøre?<br>
[CLICK]
Context: Hvad er det vi arbejder i?<br>
[CLICK]
Tools: Hvad skal agenten have adgang til i verden udenfor? eller lokalt på din PC?<br>
[CLICK]
Memory: Da en LLM er fuldstændig stateless skal der være noget til at holde på historikken. Måske også dele det på tværs af sessioner.<br>
[CLICK]
Permissions: Hvad må agenten gøre på egen hånd? Hvilke tools må den bruge?<br>
[CLICK]
Logs: Logger hvad agenten har gjort. Hvilke tools den har kaldt. Har den spawnet subagenter? Hvad svar fik den fra dem?<br>
[CLICK]
Feedback: Agenten kan spørge dig til råds (Agenten prompter dig). Hvad mener du? Skal jeg vælge X eller Y?<br>
[CLICK]
Approvals: Du skal give agenten tilladelser eller adgang til at bruge din PC. Må jeg slette dit C-drev?<br>

[CLICK]
En agent er en LLM i et Harness!

[CLICK]
Transition: Hvorfor er dette sket hurtigere i IT end i OT? Hvorfor findes der ikke agenter der kan lave AS ligeså godt som de kan lave websites? 
-->

---
layout: default
class: process-slide
---

<div class="kicker">FOUNDATION · 02 MIN</div>

# IT & OT are<br><span class="accent">converging</span>

<p class="it-ot-lead">The engineering tools are meeting. The feedback loop still has to reach the machine.</p>

<div class="it-stack-strip" role="img" aria-label="IT engineering tools and agent protocols">
  <span class="it-stack-label">SHARED<br>TOOLCHAIN</span>
  <span class="it-stack-logo vscode" title="Visual Studio Code"><simple-icons-visualstudiocode aria-hidden="true" /></span>
  <span class="it-stack-logo git" title="Git"><simple-icons-git aria-hidden="true" /></span>
  <span class="it-stack-logo github" title="GitHub"><simple-icons-github aria-hidden="true" /></span>
  <span class="it-stack-logo docker" title="Docker"><simple-icons-docker aria-hidden="true" /></span>
  <span class="it-stack-logo test" title="Unit tests"><mdi-test-tube aria-hidden="true" /></span>
  <span class="it-stack-logo cli" title="Command line interface"><mdi-console aria-hidden="true" /></span>
  <span class="it-stack-logo mcp" title="Model Context Protocol"><simple-icons-modelcontextprotocol aria-hidden="true" /></span>
  <span class="it-stack-logo copilot" title="GitHub Copilot"><simple-icons-githubcopilot aria-hidden="true" /></span>
  <span class="it-stack-logo claude" title="Claude Code"><simple-icons-claudecode aria-hidden="true" /></span>

</div>
<div class="it-ot-messages">
  <div><span>01</span><b>Agentic Engineering in IT is <strong>moving fast!</strong></b></div>
  <div><span>02</span><b>Competences are <strong>converging</strong> but solutions are <strong>diverging</strong></b></div>
  <div><span>03</span><b>Only an <strong>open Automation Platform</strong> supports a unified future</b></div>
</div>
<div class="it-ot-figure-card">
  <img class="it-ot-figure" src="/it-ot.png" alt="IT and OT convergence">
</div>
<div class="it-ot-platform" v-click>
  <div class="it-ot-platform-copy">
  </div>
  <div class="it-ot-platform-lockup">
    <img class="as-logo" src="/as-logo.png" alt="Automation Studio">
    <div class="as-labels"><span>No binaries</span><span>Only text</span></div>
  </div>
</div>

<div class="slide-id">07</div>

<!--
I mange år har "nogen" snakket om at IT og OT ville flyde sammen. Det har også tildels været rigtigt. Mange af de værktøjer der bruges i IT er nu også tilgængelige for OT. Git, Docker, HMI i web.

<b>Men siden AI er begyndt at blive en del af stacken, er IT virkeligt begyndt at "stikke af" igen.</b>

Det er ikke fordi vi ikke besider de samme kompetencer i OT, men fordi IT og hele <b>opensource</b> tankegangen bare går rigtig stærkt.

<b>LLM'erne er allerede trænet på uendeligt mange IT projekter</b>, mens OT næsten altid er closed source. Både hvad angåer selve automationsplatformen, men også det domæne vi arbejder med. 

IT har allerede værktøjer og kontekst som en naturlig del af udviklingsmiljøet: Versionsstyring, APIs, CLIs og diagnostics, MCP servere osv. Modeller og agenter kan derfor hurtigt kobles på et eksisterende feedback-loop.

<b>Selvom vi besider de samme kompetencer</b> kan vi ikke harmle op med de inovationer der sker i IT lige nu.

I OT skal vi i højere grad selv udvikle de tilsvarende værktøjer og den kontekst, som AI kan arbejde med. OT har desuden fysiske konsekvenser, lange livscyklusser, hardware- og versionsafhængigheder, motion, safety og mindre standardiseret feedback. 

[CLICK]
<b>Derfor er opgaven ikke at få AI ind i OT, men at gøre OT tilgængelig for AI.</b>

Transition: Det største gap er forskellen mellem at generere kode og at verificere koden.
-->

---
layout: default
class: foundation-slide dark-slide
---

<div class="kicker">OT ENABLEMENT · 02 MIN</div>

# What is needed to<br><span class="accent">close the gap</span>

<div class="foundation-layout">
  <div class="foundation-stack">
    <div class="foundation-row" v-click>
      <span class="foundation-index">01</span>
      <span class="foundation-icon"><mdi-database-search-outline /></span>
      <div class="foundation-copy">
        <h2>Domain knowledge</h2>
        <p>Product, platform and OEM knowledge the LLM does not carry.</p>
      </div>
      <span class="foundation-tag">B&amp;R + OEM</span>
    </div>
    <div class="foundation-row" v-click>
      <span class="foundation-index">02</span>
      <span class="foundation-icon"><mdi-file-tree-outline /></span>
      <div class="foundation-copy">
        <h2>Project context</h2>
        <p>A readable map of programs, configuration, hardware, and dependencies.</p>
      </div>
      <span class="foundation-tag">B&amp;R</span>
    </div>
    <div class="foundation-row" v-click>
      <span class="foundation-index">03</span>
      <span class="foundation-icon"><mdi-source-commit /></span>
      <div class="foundation-copy">
        <h2>Git source control</h2>
        <p>Reproducible commits make every change traceable and reversible.</p>
      </div>
      <span class="foundation-tag">B&amp;R</span>
    </div>
    <div class="foundation-row" v-click>
      <span class="foundation-index">04</span>
      <span class="foundation-icon"><mdi-tools /></span>
      <div class="foundation-copy">
        <h2>B&amp;R platform tools</h2>
        <p>Supported actions for debugging, testing, and deployment on the platform.</p>
      </div>
      <span class="foundation-tag">B&amp;R</span>
    </div>
    <div class="foundation-row" v-click>
      <span class="foundation-index">05</span>
      <span class="foundation-icon"><mdi-shield-check-outline /></span>
      <div class="foundation-copy">
        <h2>Guardrails</h2>
        <p>B&amp;R specific rules or skills. OEM architecture, coding, naming, and testing strategies. </p>
      </div>
      <span class="foundation-tag">B&amp;R + OEM</span>
    </div>
  </div>
  <div class="foundation-contract" v-click>
    <div class="foundation-contract-head">
      <span>THE ENGINEERING CONTRACT</span>
      <mdi-lock-check-outline />
    </div>
    <div class="foundation-agent">
      <span class="foundation-agent-icon"><mdi-robot-outline /></span>
      <div>
        <b>LLM / AGENT</b>
        <small>reason over feedback</small>
      </div>
    </div>
    <div class="foundation-contract-arrow"><mdi-arrow-down /></div>
    <div class="foundation-contract-flow">
      <div><span>01</span><b>READ</b><small>context that is in scope</small></div>
      <div><span>02</span><b>CHANGE</b><small>controlled platform actions</small></div>
      <div><span>03</span><b>VERIFY</b><small>tests, diagnostics, and feedback</small></div>
    </div>
    <p class="foundation-contract-foot">Same engineering pattern as IT.<br><strong>Different domain boundary.</strong></p>
  </div>
</div>

<div class="foundation-outcome"><i></i><span>CONTEXT + CONTROL + FEEDBACK</span><i></i></div>

<div class="slide-id">08</div>

<!--
<b>Hvad skal der konkret til?</b><br>
Vi kan ikke konkure med IT. Vi må indordne os. Vi kan ikke træne vores egne modeller eller lave vores eget harness. 


[CLICK]1. <b>Den manglende domæne viden som LLM'erne ikke er trænet på. B&R + OEM</b> 

[CLICK]2. <b>Projekt context. Modellen skal kunne læse filerne i projektet og forstå deres sammenhænge. B&R</b>

[CLICK]3. <b>Sourcekode, HMI, configurationer, Safety osv. skal kunne versionstyres. B&R</b>

[CLICK]4. <b>Vi skal levere de værktøjer der er nødvendige for at kunne lukke feedback-loopet på research, debugging, test og deployment. B&R</b>

[CLICK]5. <b>Vi skal definere nogle retningslinjer (guardrails) for hvordan agenten må og kan arbejde i et AS projekt. F.eks: altid opdater pkg-filen, tilføje filer til textsystemet etc.  B&R + OEM   </b>




Transition: Når fundamentet er på plads, kan vi lukke det industrielle engineering-loop.
-->

---
layout: default
class: agent-loop-slide
---

<div class="kicker">JOURNEY · 03 MIN</div>

# The path<br><span class="accent">Going forward</span>

<div class="strategy-shift" aria-label="B&amp;R strategy shift from custom models to an open platform">
  <section class="strategy-shift-side custom-model" v-click>
    <div class="strategy-shift-label"><span>THEN</span><strong>BUILD THE MODEL AND THE HARNESS</strong></div>
    <h2>AS-Copilot + AS-Code <span>pretrain + fine-tune</span></h2>
    <div class="strategy-shift-costs">
      <div><span>01</span><p><b>Expensive to build</b><small>resources, compute, and time</small></p></div>
      <div><span>02</span><p><b>Outdated quickly</b><small>a new model arrives before release</small></p></div>
      <div><span>03</span><p><b>Overcomplete by design</b><small>extra data can increase hallucination</small></p></div>
      <div><span>04</span><p><b>Fine-tuning to maintain</b><small>new data, evaluations, and retraining</small></p></div>
      <div><span>05</span><p><b>Locked to one model</b><small>never the best fit for every use case</small></p></div>
      <div><span>06</span><p><b>Requires B&amp;R hosting</b><small>the customer cannot choose the IP trust boundary</small></p></div>
    </div>
  </section>

  <div class="strategy-shift-pivot" v-click>
    <span>STRATEGY SHIFT</span>
    <mdi-arrow-right />
    <strong>Own the<br>engineering layer.</strong>
  </div>

  <section class="strategy-shift-side open-platform" v-click>
    <div class="strategy-shift-label"><span>NOW</span><strong>INTEGRATION OF YOUR CHOICE</strong></div>
    <h2>Open platform <span>any LLM / harness / IDE</span></h2>
    <div class="strategy-shift-stack">
      <div><span>CONTEXT ENGINEERING</span><small>current B&amp;R and customer knowledge</small></div>
      <i>+</i>
      <div><span>HARNESS ENGINEERING</span><small>tools, workflows, tests, and approvals</small></div>
    </div>
    <div class="strategy-shift-benefits">
      <div><mdi-bridge /><p><b>Portable as models evolve</b><small>let specialist providers lead model and harness innovation</small></p></div>
      <div><mdi-account-check-outline /><p><b>Customer choice stays visible</b><small>model, provider, hosting, data policy, and IP trust boundary</small></p></div>
    </div>
  </section>
</div>

<div class="strategy-shift-footer" v-click>
  <span>OUR DIFFERENTIATOR</span>
  <strong>B&amp;R owns the bridge.</strong>
  <small>Customers choose the model, harness, and trust boundary.</small>
</div>

<div class="slide-id">09</div>

<!--
<b>Vores strategi har ændret sig</b> og det har måske ikke været så tydeligt hvor vi egentligt er på vej hen nu. Vi vil ikke længere pretraine eller fine-tune vores egen model som et lukket AS-Copilot-økosystem. <b>Det var det rigtige valg engang</b>, fordi modellerne ikke var istand til at kode PLC. Det har ændret sig!

[CLICK]
Heldigvis:
<b>For det er dyrt og langsomt at bygge </b>

<b>Modellen risikerer at være forældet før release, </b>

og et <b>overcomplete træningssæt</b> kan give modellen mere viden end den enkelte kunde har brug for og ende med hallucinationer. Hvad hvis jeg kun bruger X20? 

Oven i det kommer <b>løbende fine-tuning, evaluering og vedligeholdelse.</b> 

<b>Vi låser os til én model,</b> selv om forskellige opgaver kræver forskellige modeller, og en <b>B&R-hostet model</b> begrænser kundens valg af AI-leverendør og måske enda konflikter med kundens IP retningslinjer.

[CLICK]
Hvad gør vi så?

[CLICK]
Vores platform er allerede åben og tekstbaseret. <b>Derfor kan vi skabe mere varig værdi med context engineering og harness engineering med de modeller og harnesses der allerede findes og kommer i fremtiden:</b> 

[CLICK]
B&R skal eje broen / integrationen og domænegrænsen, ikke alle lag i AI-stacken. Så kan vi tage den bedste nye teknologi i brug, uden at kunden skal købe ind i et lukket og forældet B&R-økosystem.

Transition: Det er den retning, vi nu bygger videre på, og som har åbnet muligheden for, at vi her i danmark f.eks kan bidrage med de integrationer der skal til.
-->

---
layout: default
class: takeaway-slide
---

<div class="kicker">WHY IT MATTERS · 02 MIN</div>

# Why care about<br><span class="accent">Agentic Engineering?</span>

<div class="why-care-layout">
  <section class="abstraction-panel" aria-label="Agentic Engineering as a new software abstraction layer">
    <div class="why-care-label"><span>THE SHIFT</span><strong>ANOTHER ABSTRACTION LAYER</strong></div>
    <div class="abstraction-ladder">
      <div class="abstraction-step"><span>01</span><div><b>Machine code</b><small>hardware instructions</small></div></div>
      <div class="abstraction-step"><span>02</span><div><b>Compiler</b><small>translate intent into code</small></div></div>
      <div class="abstraction-step"><span>03</span><div><b>Frameworks</b><small>compose reusable systems</small></div></div>
      <div class="abstraction-step is-current"><span>04</span><div><b>Agentic workflow</b><small>intent + context + tools + feedback</small></div></div>
    </div>
    <div class="abstraction-caption"><span>THE COMPETITIVE EDGE</span><strong>Master it early.<br>Or be outpaced.</strong></div>
  </section>

  <section class="why-care-list" aria-label="Reasons to care about Agentic Engineering">
    <div class="why-care-list-head"><span>WHY CARE NOW</span><small>the advantage moves to the workflow</small></div>
    <div class="why-care-item" v-click><span>01</span><div><b>It is the next abstraction layer</b><small>Learn to master it, or be outpaced by those who do.</small></div></div>
    <div class="why-care-item" v-click><span>02</span><div><b>It is the future of software development</b><small>Whether we like it or not, agentic workflows are joining the stack.</small></div></div>
    <div class="why-care-item" v-click><span>03</span><div><b>Knowledge becomes part of the system</b><small>Store expertise in workflows, not only in people.</small></div></div>
    <div class="why-care-item" v-click><span>04</span><div><b>Productivity can finally buy quality</b><small>Reinvest implementation speed in tests, review, and evidence.</small></div></div>
    <div class="why-care-item" v-click><span>05</span><div><b>Agility and profitability</b><small>Ramp up or down as needed; profit depends less on one perfect team.</small></div></div>
  </section>
</div>

<div class="why-care-footer" v-click><span>THE PAYOFF</span><strong>More agility. More quality. More resilient profit.</strong></div>

<div class="slide-id">10</div>

<!--
Lad os slutte introen af med at opsummere:
Hvorfor er det interressant? Hvorfor skal vi investere vores tid i AE?

[CLICK]
1. Man skal forstå at AI er det næste naturlige abstraktionslag. Dem der formår at bruge AI effektivt vil til enhver tid udkonkurerer dem der ikke gør! Vi bliver ikke arbejdsløse, vi flytter bare fokus op ad abstraktionsstigen. Ikke for at blive dovne, men for at kunne nå mere i en verden der forventer mere.

[CLICK]
2. Uanset om man elsker AI eller er fuld af skepsis, så må man indse at det er blevet en del af stacken og det er kommet for at blive. Jeg synes personligt at det er blevet 100 gange sjovere at være ingeniør. Vi kan lave de vildeste ting og vi bliver forundrede hver dag. 

[CLICK]
3. Viden bliver gemt i systemet i stedet for i individer. Systemet skal ikke på ferie, på barsel, er syg eller (gud forbyde det) siger op.

[CLICK]
4. Vi får muligheden for at geninvestere vores tid til at opnå bedre kvalitet, og ved kontinuerlig optimering der leder til mere autonomi og mere troværdighed.

[CLICK]
5. Vores afdeling bliver langt mere agil og robust. Det skallerer efter behov. Ikke kun efter mennesker.

Jeg startede med at sige, at AI foredrag næsten altid lover guld og grønne skove og at det her skulle være anderledes??. Jeg beklager hvis det ikke er lykkedes indtil videre.

[CLICK]

Transition: Slut med intro.
-->

---
layout: default
class: devops-cover ai-workshop-cover dark-slide
---

<div class="devops-chapter">01</div>

<div class="kicker">WORKSHOP 01 · 40 MIN</div>
<div class="part-label">LARS JENSEN · AUTOMATION ENGINEER</div>

# It's all about<br><span class="accent">the workflow</span>

<p class="devops-cover-copy">The model proposes. The harness provides context and feedback. The workflow governs.</p>

<div class="devops-spine" v-motion :initial="{ opacity: 0, y: 18 }" :enter="{ opacity: 1, y: 0, transition: { delay: 300 } }">
  <div><span>01</span><b>PLAN</b><small>What and how</small></div>
  <i></i>
  <div><span>02</span><b>IMPLEMENT</b><small>According to guardrails</small></div>
  <i></i>
  <div><span>03</span><b>TEST</b><small>Validate the result</small></div>
  <i></i>
  <div><span>04</span><b>APPROVE</b><small>What is being deployed</small></div>
</div>

<div class="slide-id">11</div>

<!--
Inden vi springer til næste punkt på dagsordenen:

- Spørgsmål til mig?


Det vigtigste er ikke AI-modellen eller agenten. Det er workflowet.

Modellen kan udskiftes. Harnesset kan ændres. Men workflowet definerer, hvordan ide bliver til tickets, hvordan løsningerne bliver implementeret, reviewed og testet og hvem der i sidste ende må godkende resultatet.

Det er et levende engineering-system. Det skal versionsstyres, måles, vedligeholdes og forbedres, præcis som andre dele af jeres platform.

transition: Og når vi taler om AI-agenter og kode, er der ét begreb, alle har hørt: vibe coding.
-->

---
layout: default
class: maturity-compare-slide dark-slide
---

<figure class="vibe-coder-visual">
  <img src="/vibe-coder.png" alt="Vibe coder working at an unpredictable bottle line">
</figure>

<div class="slide-id">12</div>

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
class: use-case-slide dark-slide
---

<div class="status-badge direction">USE CASE · BOUNDED FEATURE</div>
<div class="kicker">FEATURE REQUEST · 03 MIN</div>

# Recover the axis fault.<br><span class="accent">Resume the batch.</span>

<div class="use-case-layout">
  <div class="use-case-brief">
    <div class="use-case-intent">
      <span>FEATURE REQUEST</span>
      <p>When the conveyor axis faults, stop cleanly, clear every uncapped bottle off the conveyor as reject, keep the produced count, and resume the same 100-bottle batch.</p>
    </div>
    <div class="use-case-contract">
      <div><span>01</span><b>OBSERVE</b><small>Abort is visible and the counter holds its value.</small></div>
      <div><span>02</span><b>CLEAR</b><small>Reject every uncapped bottle, empty or filled.</small></div>
      <div><span>03</span><b>RESUME</b><small>Start again and resume counting from the held value.</small></div>
      <div><span>04</span><b>PROVE</b><small>Complete the 100 batch with state and logbook evidence.</small></div>
    </div>
  </div>

  <div class="use-case-machine">
    <BottleConveyor interactive />
    <div class="use-case-machine-caption"><span>INTERACTIVE CONTROLLER</span><b>E-STOP → CLEAR → START</b></div>
  </div>
</div>

<div class="use-case-bridge" v-click>
  <div><span>THE WORKSHOP QUESTION</span><b>How can an agent implement this without becoming the spec, tester, and approver?</b></div>
  <mdi-arrow-right />
  <strong>Build the workflow</strong>
</div>

<div class="slide-id">13</div>

<!--
Lad os prøve at kigge på et konkret eksempel, som resten af workshoppen skal besvare.

<b>Feature request:</b> Når conveyor-aksen fejler, skal maskinen stoppe kontrolleret. Clear skal rydde alle flasker, der endnu ikke er cappet - uanset om de er tomme eller fyldte - og de tæller som reject. Counteren beholder sin værdi, og batchen fortsætter fra samme tal ved start, indtil de 100 flasker er færdige.

Vis fejlen og det ønskede resultat, men forklar ikke løsningen endnu. Stil i stedet workshop-spørgsmålet: <b>Hvordan kan vi uddelegere implementeringen til en agent, uden at agenten samtidig bliver specifikation, tester og godkender?</b>

Resten af workshoppen bygger svaret: MCP leverer viden, AS CLI udfører og observerer, skills og guardrails styrer arbejdet, tests leverer evidens, og mennesker samt gates afgør, om ændringen må fortsætte.

[CLICK]
Transition: Men før vi bygger svaret – hvilke problemer rammer vi egentlig, når agenter skriver koden?
-->

---
layout: default
class: navigator-slide problems-slide dark-slide
clicks: 8
---

<div class="kicker">AGENT WORKFLOWS · THE PROBLEMS</div>

# Eight problems <span class="accent">we hit with agents</span>

<SkillProblemList />

<div class="slide-id">13B</div>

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

<div class="slide-id">14</div>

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
class: mcp-basics-slide dark-slide
---

<div class="kicker">MODEL CONTEXT PROTOCOL · 03 MIN</div>

# MCP - the semantic<br><span class="accent">tool API for Agents</span>

<div class="mcp-architecture" role="img" aria-label="An MCP server exposes tools and resources. The available servers are described in a manifest inside the LLM context window, where the agent can decide whether a tool is useful for the current task.">
  <section class="mcp-server-column" v-click="1">
    <div class="mcp-step-label">01 · EXPOSE</div>
    <div class="mcp-server-stack">
      <div class="mcp-server-card mcp-github-card">
        <div class="mcp-server-heading"><simple-icons-github class="mcp-github-mark" aria-hidden="true" /><b>GITHUB MCP</b><span class="mcp-transport-badge remote">REMOTE · HTTPS</span></div>
        <p class="mcp-endpoint">https://api.githubcopilot.com/mcp/</p>
        <div class="mcp-capability-group">
          <span class="mcp-capability-label"><mdi-wrench-outline /> TOOLS</span>
          <div class="mcp-chip-row"><span>search_repositories</span><span>create_issue</span></div>
        </div>
        <div class="mcp-capability-group">
          <span class="mcp-capability-label"><mdi-file-document-outline /> RESOURCES</span>
          <div class="mcp-chip-row"><span>repository_content</span></div>
        </div>
      </div>
      <div class="mcp-server-card mcp-as-help-card">
        <div class="mcp-server-heading"><mdi-book-open-page-variant-outline class="mcp-as-help-mark" aria-hidden="true" /><b>AS-HELP MCP</b><span class="mcp-transport-badge local">LOCAL · STDIO</span></div>
        <p class="mcp-endpoint">as-help-server.exe · AS6 Help</p>
        <div class="mcp-capability-group">
          <span class="mcp-capability-label"><mdi-wrench-outline /> TOOLS</span>
          <div class="mcp-chip-row"><span>search_help</span><span>get_page_by_id</span></div>
        </div>
        <div class="mcp-capability-group">
          <span class="mcp-capability-label"><mdi-message-text-outline /> PROMPTS</span>
          <div class="mcp-chip-row"><span>help_search</span><span>help_details</span></div>
        </div>
      </div>
    </div>
  </section>

  <div class="mcp-flow-arrow" aria-hidden="true" v-click="2"><span>discover</span><i></i></div>

  <section class="mcp-context-column" v-click="2">
    <div class="mcp-step-label">02 · DESCRIBE</div>
    <div class="mcp-context-card">
      <div class="mcp-context-heading"><span>MCP Manifest</span><small>connected MCPs + tools</small></div>
      <div class="mcp-manifest">
        <div class="mcp-manifest-heading"><b>TOOL CONTRACTS</b><span>INPUT → RETURNS</span></div>
        <div class="mcp-tool-server github"><simple-icons-github aria-hidden="true" /><b>GITHUB · REMOTE</b></div>
        <div class="mcp-tool-contract">
          <div class="mcp-tool-title"><strong>search_repositories</strong><span>READ</span></div>
          <div><b>in</b> query · optional org/owner qualifiers</div>
          <div><b>out</b> matching repos: name, owner, description, URL</div>
        </div>
        <div class="mcp-tool-contract">
          <div class="mcp-tool-title"><strong>create_issue</strong><span class="is-write">WRITE</span></div>
          <div><b>in</b> owner, repo, title · optional body/labels/assignees</div>
          <div><b>out</b> issue number, state, URL</div>
        </div>
        <div class="mcp-tool-server as-help"><mdi-book-open-page-variant-outline aria-hidden="true" /><b>AS-HELP · LOCAL</b></div>
        <div class="mcp-tool-contract">
          <div class="mcp-tool-title"><strong>search_help</strong><span>READ</span></div>
          <div><b>in</b> query · optional limit/category</div>
          <div><b>out</b> page IDs, titles, breadcrumbs, previews</div>
        </div>
        <div class="mcp-tool-contract">
          <div class="mcp-tool-title"><strong>get_page_by_id</strong><span>READ</span></div>
          <div><b>in</b> page_id · optional text/html/breadcrumb</div>
          <div><b>out</b> full page text, metadata, online URL</div>
        </div>
      </div>
      <div class="mcp-context-note"><mdi-information-outline /> Tool definitions are discoverable &mdash; the agent retrieves each tool's input schema before it calls it.</div>
    </div>
  </section>

  <div class="mcp-flow-arrow" aria-hidden="true" v-click="3"><span>reason</span><i></i></div>

  <section class="mcp-decision-column" v-click="3">
    <div class="mcp-step-label">03 · CHOOSE</div>
    <div class="mcp-decision-card">
      <div class="mcp-agent-mark"><mdi-brain /> <span>AGENT DECISION</span></div>
      <p>Task: decode ACOPOS error <strong>7070</strong> from the logbook</p>
      <strong>CALL search_help</strong>
      <div class="mcp-decision-options"><span class="is-call">CALL TOOL</span><i>or</i><span>ANSWER</span></div>
      <small>The model chooses a useful capability, or answers directly if the context is enough.</small>
    </div>
  </section>
</div>

<div class="mcp-takeaway" v-click="4"><span>MCP is not the model.</span><strong>It makes capabilities discoverable and callable through a shared semantic contract.</strong></div>

<div class="slide-id">15</div>

<!--
MCP står for Model Context Protocol. Tænk på det som et semantisk tool-API: en server beskriver sine tools og resources, så en model kan opdage dem og bruge på en standardiseret måde.

[CLICK]
<b>Et eksempel kunne være den officielle GitHub MCP server.</b>
Den har en lang række tools til alt lige fra at oprette issues og PR, læse repositories, merge branches osv. 


<b>Som andet eksempel har vi vores egen AS-Help MCP</b>. Det er en lokal server, der via stdio, stiller funktioner til rådighed for at søge i B&R Automation Studio help: search_help, get_categories, browse_section og get_page_by_id. 

<b> Hjælpen er som vores bibel. Den indeholder masive mængder da omkring alle vores produkter, libraries, fejlkoder og løsninger </b>

[CLICK]
Manifestet er ikke selve dataene eller udførelsen. Det giver modellen et katalog over tilgængelige MCP-servere, deres tools med beskrivelser og input-formater i den kontekst, den arbejder med. På baggrund af opgaven kan modellen vælge at kalde search_help for at slå ACOPOS error 7070 op i AS-dokumentationen, create_issue for at rapportere en fejl, eller svare uden et tool.

[CLICK]
En MCP server gør altså sine funktioner tilgængelige over et standard interface som en agent kan forstå

transition: Og det er præcis det, B&R nu gør med sin egen officielle MCP server.
-->

---
layout: default
class: mcp-image-pair-slide dark-slide
---

<div class="kicker">OFFICIAL B&amp;R MCP SERVER</div>

# Official B&R MCP<br><span class="accent">On B&R Community</span>

<div class="mcp-image-pair">
  <img src="/br-mcp.png" alt="B&R MCP server setup guidance on the B&R Community">
</div>

<div class="mcp-image-link">
  <mdi-link-variant /><a href="https://community.br-automation.com/t/release-2026-use-b-r-mcp-server-with-any-ai-assistant-using-jwt-from-as-code-6-7-github-copilot-continue-dev-more/11705" target="_blank">community.br-automation.com — Use B&amp;R MCP Server with any AI assistant (JWT from AS Code 6.7)</a>
</div>

<div class="slide-id">16</div>

<!--
Official B&R MCP

<b> Udover hjælpen indeholder den yderligere documentation, sales notices, changelogs, support tickets osv. </b>

Den som er med i Agentic Bridge. Den indeholder mere B&R viden end bare hjælpen, men den har også nogle begrænsninger. 

1. Den afspejler ikke kun de produkter og libraries du bruger / har installeret, men alt der er tilgængeligt. 

2. Den er hosted på en B&R cloud service. Dine prompts bliver sendt ud af din computer, men bliver ikke logget eller analyseret.

3. Den giver ikke refferencer på alle svar, da nogle data ikke er tilgængelige som pdf'er eller hjælp URL'er. 

4. Den er i Beta. Vi anbefaler AS-Help, BR-Community MCP indtil den bliver bedre.


transition: Hvad er der ellers af brugbare MCP-Servere?
-->

---
layout: default
class: br-role-slide
routeAlias: mcp-overview
---

<div class="kicker">COMMUNITY CONNECTORS · 03 MIN</div>

# Practical knowledge<br><span class="accent">connectors</span>

<div class="br-role-stack">
  <a class="role-layer" href="https://github.com/br-automation-community/as-help-mcp" target="_blank" rel="noopener noreferrer" aria-label="Open AS-Help MCP on GitHub">
    <div class="role-number">01</div>
    <mdi-book-open-page-variant-outline />
    <div><span>B&amp;R COMMUNITY · GITHUB</span><b>AS-HELP MCP</b><small>search installed Automation Studio help</small></div>
    <div class="micro-status community role-link">GH REPO <mdi-open-in-new aria-hidden="true" /></div>
  </a>
  <a class="role-layer" href="https://github.com/br-automation-community/br-community-mcp" target="_blank" rel="noopener noreferrer" aria-label="Open B&amp;R Community MCP on GitHub">
    <div class="role-number">02</div>
    <mdi-forum-outline />
    <div><span>B&amp;R COMMUNITY · GITHUB</span><b>BR-COMMUNITY MCP</b><small>research B&amp;R community discussions</small></div>
    <div class="micro-status community role-link">GH REPO <mdi-open-in-new aria-hidden="true" /></div>
  </a>
  <a class="role-layer" href="https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/overview" target="_blank" rel="noopener noreferrer" aria-label="Open Work IQ MCP documentation on Microsoft Learn">
    <div class="role-number">03</div>
    <mdi-account-network-outline />
    <div><span>MICROSOFT · LEARN</span><b>WORK IQ</b><small>ground Microsoft 365 work context</small></div>
    <div class="micro-status direction role-link">MS LEARN <mdi-open-in-new aria-hidden="true" /></div>
  </a>
  <a class="role-layer" href="https://github.com/atlassian/atlassian-mcp-server" target="_blank" rel="noopener noreferrer" aria-label="Open the Atlassian MCP server on GitHub">
    <div class="role-number">04</div>
    <mdi-view-grid-outline />
    <div><span>ATLASSIAN · GITHUB</span><b>ATLASSIAN MCP</b><small>connect Jira and Confluence context</small></div>
    <div class="micro-status community role-link">GH REPO <mdi-open-in-new aria-hidden="true" /></div>
  </a>
  <a class="role-layer" href="https://github.com/github/github-mcp-server" target="_blank" rel="noopener noreferrer" aria-label="Open the official GitHub MCP server on GitHub">
    <div class="role-number">05</div>
    <simple-icons-github />
    <div><span>OFFICIAL · GITHUB</span><b>GITHUB MCP</b><small>read repos, issues, and pull requests</small></div>
    <div class="micro-status community role-link">GH REPO <mdi-open-in-new aria-hidden="true" /></div>
  </a>
  <a class="role-layer" href="https://github.com/figma/mcp-server-guide" target="_blank" rel="noopener noreferrer" aria-label="Open the Figma MCP server guide on GitHub">
    <div class="role-number">06</div>
    <mdi-vector-square />
    <div><span>FIGMA · GITHUB</span><b>FIGMA MCP</b><small>bring design context into engineering</small></div>
    <div class="micro-status community role-link">GH REPO <mdi-open-in-new aria-hidden="true" /></div>
  </a>
  <a class="role-layer" href="https://github.com/microsoft/playwright-mcp" target="_blank" rel="noopener noreferrer" aria-label="Open the Playwright MCP server on GitHub">
    <div class="role-number">07</div>
    <mdi-web-check />
    <div><span>MICROSOFT · GITHUB</span><b>PLAYWRIGHT MCP</b><small>drive and verify HMI in a real browser</small></div>
    <div class="micro-status community role-link">GH REPO <mdi-open-in-new aria-hidden="true" /></div>
  </a>
  <a class="role-layer" href="https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem" target="_blank" rel="noopener noreferrer" aria-label="Open the Filesystem MCP server on GitHub">
    <div class="role-number">08</div>
    <mdi-folder-open-outline />
    <div><span>MCP REFERENCE · GITHUB</span><b>FILESYSTEM MCP</b><small>read and write project files under policy</small></div>
    <div class="micro-status community role-link">GH REPO <mdi-open-in-new aria-hidden="true" /></div>
  </a>
</div>

<div class="slide-id">17</div>

<!--
Eksempler på relevante MCP servere:

transition: Alle de her MCP servere kan man selvfølgelig bruge i sine Agentic Engineering workflows, men man kan også bruge dem til andre formål!
-->

---
layout: default
class: support-agent-sequence-slide
---

<div class="support-agent-sequence">
  <img class="support-agent-frame" src="/support-agent-welcome.png" alt="B&R Support Agent welcome screen">
  <img class="support-agent-frame" src="/support-agent-chat.png" alt="B&R Support Agent chat response" v-click="1">
  <img class="support-agent-frame" src="/online-help.png" alt="B&R Automation Help documentation page" v-click="2">
</div>

<div class="slide-id">18</div>

<!--
<b>Et eksempel på en application som vi har lavet - B&R Support Agent</b>

Her kan man forbinde et workspace så agenten kan kigge i et project.

Man kan uploade filer. Det kunne f.eks være en system dump eller en wireshark trace.

<b>Man kan give den instruktioner:</b> F.eks Ved spørgsmål der indeholder kundenavn, tjek altid for tidligere sager på Jira, eller kig altid på denne sharepoint side når det handler om Codian robotter.

Den kan nu bruge dens forbundne MCP servere til at søge den fornødne domæneviden.

- AS4 / AS6 help
- Atlassian (Jira tickets og confluence dokumentation)
- br-community mcp
- workIQ (sharepoint, teams kanaler, support mail box)
- Revision history (released firmware med release notes)

[CLICK]

Vi kan stille den et spørgsmål og se hvordan den bruger sine tools.

Og hvordan den i det her tilfælde giver link direkte til online-hjælpen.

[CLICK]

<b>USECASES:</b>

Der er mange usecases hvor vi har sparet enormt meget tid med sådan et værktøj.

1. Gennerel søgning i vores interne systemer
2. Validere at et problem ikke tidligere har været løst inden det sendes videre til HQ.
3. Finde komplekse sammenhænge mellem logs, kode og tidligere historik.
<b>Vi har fundet bugs vi ALDRIG havde fundet uden!</b>

<b>Det er ikke længere nødvendigt at det er firmaets bedste mand der hjælper til med support!</b>


transition: Det er hvad man kan med den rette domæneviden. Men hvad hvis vi rent faktisk skal løse noget på en maskine?
-->

---
layout: default
class: demo-slide dark-slide as-cli-slide
---

<div class="status-badge demonstrator">DEMONSTRATOR</div>
<div class="kicker">EXECUTION · 04 MIN</div>

# as cli:<br><span class="accent">action + observation</span>

<div class="demo-steps">
  <div v-click><span>01</span><b>BROWSE</b><small>as --help → command surface</small></div>
  <div v-click><span>02</span><b>PROJECT STATUS</b><small>name · config · cpu</small></div>
  <div v-click><span>03</span><b>SIM ENABLE</b><small>simulation on CPU</small></div>
  <div v-click><span>04</span><b>BUILD SIM</b><small>build + install to ARsim</small></div>
  <div v-click><span>05</span><b>PLC CONNECT</b><small>--ip 127.0.0.1</small></div>
  <div v-click><span>06</span><b>VAR READ</b><small>gProductionCount → value + type</small></div>
  <div v-click><span>07</span><b>VAR WRITE</b><small>gCmdClear → written</small></div>
  <div v-click><span>08</span><b>LOGBOOK READ</b><small>$arlogsys → error entries</small></div>
  <div v-click><span>09</span><b>BUILD PIP</b><small>offline install package</small></div>
</div>

<TerminalCli />

<div class="slide-id">19</div>

<!--
`AS CLI` er et command-line interface der kan bruges af et menneske, et script, en automatisk test, en CI-pipeline og en agent.

AS CLI er selve rygraden i Agentic Bridge og er noget <b>vi har udviklet her i DK</b>. Det er et mere eller mindre komplet interface til Automation Studio 6 og kan mange af de samme ting som man ellers manuelt skal udføre i automation studio. <b>Ud over selve runtime funktionerne som vi kigger på om lidt, så kan det også tilføje libraries, hardware, tasks, hmi, konfigurationer osv.</b> Selvom det selvfølgelig bare er text, så er det mere pålideligt at bruge den existerende scripting engine bag AS, så alt bliver indsat rigtigt og konfigureret med valide parametre.

Det åbner Automation Studio i headless mode (uden GUI) og forbinder direkte til backenden i AS. 

[CLICK]

Da vi designede CLI'et var det vigtigt for os, at AI blev tænkt ind i designet. Dvs. at en Agent skal selv kunne finde ud af at bruge det, uden at man skal instruere den i hvordan.

Agenten kan lave --help overalt for at søge information om hvilke kommandoer og hvilke parametre den kan bruge og hvad de vil returnere.
[CLICK]

Den kan give status på det projekt den er forbundet til

[CLICK]

Det kan simulere, men også betjene simulatoren. Den kan f.eks skrue op eller ned for tiden. På den måde kan den prøve ting af i slowmotion eller speede tiden op hvis den skal køre en test på et stort batch.

[CLICK]

Det kan builde projektet til enten fysisk hardware eller en simulator  

[CLICK]

Forbinde til PLC'en eller simulatoren

[CLICK]

Læse variable

[CLICK]

Skrive variable

[CLICK]

Læse logbøger 

[CLICK]

Lave en PIP pakke. ProjectInstallationPackage PIP (Deployment artifact)

transition: Med MCP har agenten domæneviden, og med CLI'et kan den handle og observere. Det sidste ben i Agentic Bridge er styringen: guardrails og skills. 
-->

---
layout: default
class: guardrails-slide dark-slide
---

<div class="kicker">ENGINEERING CONTRACT · 05 PRINCIPLES</div>

# Guardrails for<br><span class="accent">useful speed</span>

<p class="guardrails-lead">Principles keep agent output compatible with the machine, the operator, and the release process.</p>

<div class="guardrails-grid">
  <article class="guardrail-principle" v-click>
    <div class="guardrail-head"><span>01</span><mdi-file-tree-outline /></div>
    <h2>Architecture</h2>
    <p>Bound the agent by modules, interfaces, and ownership.</p>
    <small>CLEAR DEPENDENCIES</small>
  </article>
  <article class="guardrail-principle" v-click>
    <div class="guardrail-head"><span>02</span><mdi-text-box-outline /></div>
    <h2>Naming conventions</h2>
    <p>How to name: vars, globals, types, io, safety, alarms, recipe</p>
    <small>CONSISTENT + SEARCHABLE</small>
  </article>
  <article class="guardrail-principle" v-click>
    <div class="guardrail-head"><span>03</span><mdi-test-tube /></div>
    <h2>TDD</h2>
    <p>Specify behavior first; make red, green, refactor routine.</p>
    <small>PROVE THE CHANGE</small>
  </article>
  <article class="guardrail-principle" v-click>
    <div class="guardrail-head"><span>04</span><mdi-monitor-dashboard /></div>
    <h2>HMI Design</h2>
    <p>Expose state, intent, alarms, and recovery to the operator.</p>
    <small>OPERATOR CAN ACT</small>
  </article>
  <article class="guardrail-principle" v-click>
    <div class="guardrail-head"><span>05</span><mdi-shield-check-outline /></div>
    <h2>Safety rules</h2>
    <p>Separate safety from optimization. Stop on uncertainty.</p>
    <small>HUMAN APPROVAL</small>
  </article>
</div>

<div class="guardrails-footer" v-click>
  <span>GUARDRAILS TURN GOOD INTENT INTO CHECKABLE ENGINEERING</span>
  <strong>READ · CHANGE · VERIFY</strong>
</div>

<div class="slide-id">20</div>

<!--
Det sidste ben i Agentic Bridge er en samling af skills der hjælper agenten med at arbejde med forskellige områder af vores platform. 

Hvordan arbejder man med mappView?
Hvordan konfigurer man en delta-robot?
Hvordan konfigurerer man trafic-manageren i vores Acopos 6D system?

Derudover bør man også tage stilling for de ting der ikke kun er B&R-relevante, men relevante for kundens maskine og det domæne de arbejder med. 


[CLICK]
Det kan være krav til arkitektur. PackML, ISA88 osv.

[CLICK]
Naming konventions

[CLICK]
Testing strategi

[CLICK]
HMI og GUI design

[CLICK]
Safety principper

[CLICK]
transition: Guardrails er med til at guide agenten når den specificerer, implementere og reviewer. Lad os se, hvordan tooling, guardrails og skills hænger sammen i ét loop.
-->

---
layout: default
class: feedback-slide dark-slide
---

<div class="kicker">EXECUTABLE FEEDBACK · 03 MIN</div>

# Close the industrial<br><span class="accent">engineering loop</span>

<AutomationStudioAgent />

<div class="slide-id">21</div>

<!--
Et agentforslag er først værdifuldt, når vi kan lukke loopet helt. Før loopet kan handle, skal det have domænekontekst: projektstruktur, produkt- og versionsviden, regler og intent. Projektet skal derefter kunne bygges reproducerbart. Vi skal kunne starte en kontrolleret simulation, stimulere en tilstand, observere variable og logbook og sammenligne resultatet med et krav.

På sliden ses guardrails via instructions og skills, derefter research via AS-HELP, BR-COMMUNITY, GitHub og den officielle, cloud-baserede B&R MCP. Automation Studio læser og skriver kode gennem Main.st-editoren, mens as bygger, simulerer, læser variable og læser logbook.

DevOps udfører en kendt sekvens deterministisk. Agenten vælger næste afgrænsede handling ud fra feedback. Det er derfor vigtigt, at det samme command contract kan anvendes af en engineer, en test, en pipeline og en agent.

transition: Men før vi går videre – hvor står vi med de otte problemer?
-->

---
layout: default
class: navigator-slide problems-slide dark-slide
clicks: 1
---

<div class="kicker">AGENT WORKFLOWS · RECAP</div>

# Eight problems <span class="accent">we hit with agents</span>

<SkillProblemList recap :solved="['P8']" />

<div class="slide-id">21B</div>

<!--
Så er vi allerede kommet rigtig langt! ;-)
Lad os lige vende tilbage til de otte problemer fra starten.

[CLICK]
P8 – agenten kender ikke vores platform (og vores domæne) – er løst. Med MCP har agenten B&R-viden, og med AS CLI kan den bygge, simulere og validere PLC-koden selv. Loopet er lukket. 

transition: Jeg mener at vi kan løse de resterende 7 problemer med skills og den måde vi bruger dem på.
-->

---
layout: default
class: skills-slide dark-slide
---

<div class="status-badge general">OPEN ECOSYSTEM</div>
<div class="kicker">AGENT WORKFLOWS · 02 MIN</div>

# <span class="accent">Skills</span>.sh

<SkillsEmbed />

<div class="slide-id">22</div>

<!--
Hvis man kender skills.sh lavet af vercel, så ved man at der findes rigtig mange skills og at de er tilgængelige for langt de fleste agenter. 

Mange af dem er <b>ligeså relevante</b> for et automationsprojekt som for altmuligt andet. Og bruger man <b>DevOps principper</b>, så behøver man ikke at opfinde den dybe tallerken igen. Der er rigtig gode skills til alle de forskellige faser.

Men det er en jungle!

Men der findes heldigvis software-udviklere der langt dygtigere en mig, og som har udviklet komplette skills-set som kan assistere os med alt den tunge filosofi og de gode principper.

<b>Superpowers: Autonomt skillset der ikke kræver meget viden for at bruge. Agenten finder selv ud af at loade de relevante skills, men vi mister kontrollen</b>

<b>Addy Osmani: Rettet mod web-udvikling og performance optimering. Nemt og overskueligt, men passer ikke så godt til vores principper i Automations branchen som andre skills</b>

<b>Matt Pocock: Komplet skill-set fra start til slut. Kræver mere viden om software udviklingsprincipper og AI-agenternes svagheder, men lader os selv styre processen. Det kan føles mere manuelt, men det åbner samtidigt op for at man kan automatisere det, og stadig stole på resultatet</b>

transition: Og skills er ikke kun teknik og værktøjer. Nogle af de mest populære skills handler om, hvordan man arbejder – fra idé til PR.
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

<div class="slide-id">23</div>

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
class: navigator-slide problems-slide dark-slide
clicks: 3
---

<div class="kicker">AGENT WORKFLOWS · THE PILLARS</div>

# Why a process? <span class="accent">Three pillars</span>

<SkillProblems />

<div class="slide-id">23B</div>

<!--
De tre søjler, som hele workflowet hviler på – svaret på de otte problemer, vi så i starten. Hvert skill, vi lige har set, hører til mindst én af dem. Idéerne er ikke nye – de er bare blevet vigtigere, fordi agenten skriver kode meget hurtigere end os.

[click]
<b>Shift left – validering er en del af planen.</b> Søjlerne er prisen for at rette én misforståelse. Under planlægningen koster det ét spørgsmål. Ved FAT og SAT bliver det dyrt, og ved idriftsættelse koster det et besøg hos kunden. Det røde kryds er der, hvor vi traditionelt har fundet fejlene: ved commissioning.

Med agenter bliver det værre: de skriver hurtigt, så en forkert antagelse bliver til rigtig meget kode, før nogen opdager det. Derfor flytter vi valideringen til venstre – de turkise flueben:
- /grill-with-docs og /prototype validerer intentionen.
- /to-spec skriver acceptkriterierne ind, før der er kode.
- /tdd starter med en rød test, og /code-review kommer før merge.

[click]
<b>Smart zone – samme model, mere kontekst, dårligere resultater.</b> Vi så det lige i Matts flow – her er tallene bag (P5).

Tallene nederst er vores eksempel:
- Planlægningen – grill, spec og tickets – bruger cirka halvdelen af ét vindue.
- Hver ticket får et frisk vindue på 30-36 %.
- Reviewerne får et frisk vindue og ser kun diff'en, ikke historikken.
- Gør man det hele i ét vindue, ender man på 91 % – i dumb zone, og det er netop review'et, der lider.

Værktøjerne: /handoff, /clear, subagenter via /implement-spec og friske reviewere i /code-review.

[click]
<b>Vertikale slices – skær gennem alle lag, også hardware.</b> Øverst den horisontale plan: først al PLC-logikken, så HMI'en, så I/O og motion – og hardwaren møder vi først til FAT. Intet kører før til sidst, og så er det dyrt at finde fejl.

Nederst den vertikale: hver ticket er en tracer bullet gennem HMI, PLC, I/O og motion, hardware og test. Flaskemaskinen:
- T-01 stop og vis fejlen: fejlbanner, Aborting → Aborted, akse-fejlbit, simuleret aksefejl, test "fejl stopper linjen".
- T-02 reject uncapped flasker.
- T-03 resume samme batch.

Hardware er simuleret i ARsim fra dag ét og rigtig til FAT. Hver ticket kan bevises for sig og passer i én smart zone. Blocking edges mellem tickets bliver til en task graph, så subagenter kan køre parallelt. Skills: /to-tickets, /implement-spec, /tdd og /codebase-design.

<b>Fundamentet under alle tre søjler: forudsigeligt output, nem validering og hurtig deployment.</b> Det er det, vi får ud af det hele. Samme proces giver samme kvalitet hver gang. Små, afgrænsede ændringer med deres egen test er nemme at reviewe og validere. Og når hver slice virker hele vejen igennem, kan den merges og deployes, så snart den er grøn.

transition: Korte spørgsmål - derefter PAUSE 13.15-13.30.
-->

---
layout: default
class: questions-slide break-slide dark-slide
---

<div class="kicker">BREAK · 15 MIN</div>

# Break
<br />
<div class="questions-hero">
  <div class="questions-mark" aria-hidden="true"><span>BACK AT</span><b>13.30</b></div>
  <div class="questions-hero-copy">
    <span>UP NEXT</span>
    <strong>DevOps in industry</strong>
    <p>Version · build · test · release</p>
  </div>
</div>

<!--
PAUSE 13.15-13.30. Mads gør demo-miljøet klar (ARsim, GitHub, release-server, Playwright).
-->


---
layout: default
class: devops-cover ai-workshop-cover dark-slide
---

<div class="devops-chapter">02</div>

<div class="kicker">WORKSHOP 02 · 45 MIN</div>
<div class="part-label">MADS ANDERSEN · AUTOMATION ENGINEER</div>

# DevOps in<br><span class="accent">industry</span>

<p class="devops-cover-copy">Building confidence in a world of AI-generated change</p>

<div class="devops-spine" v-motion :initial="{ opacity: 0, y: 18 }" :enter="{ opacity: 1, y: 0, transition: { delay: 300 } }">
  <div><span>01</span><b>VERSION</b><small>known inputs</small></div>
  <i></i>
  <div><span>02</span><b>BUILD</b><small>repeatable output</small></div>
  <i></i>
  <div><span>03</span><b>TEST</b><small>behavioral evidence</small></div>
  <i></i>
  <div><span>04</span><b>RELEASE</b><small>reviewable change</small></div>
</div>

<div class="slide-id">25</div>

<!--
"Jeg hedder Mads Andersen og har arbejdet næsten 8 år hos B&R.

Jeg har primært arbejdet i OT-verdenen, men har altid haft en stor interesse for software engineering og de værktøjer og workflows man bruger i IT.

Igennem mange år har vi talt om at OT og IT langsomt bevæger sig tættere på hinanden.

Men de sidste par år er det accelereret voldsomt.

Vi har lige hørt om Agentic Engineering og hvordan AI kan hjælpe os med at skabe software hurtigere end tidligere.

Men det rejser et nyt spørgsmål:

Hvordan sikrer vi kvaliteten når mængden af software og ændringer stiger?

Det er i virkeligheden det DevOps handler om.

Hvordan vi kan vi kan prompte vores AI på en måde så outputtet bliver determinstisk og har en høj kvalitet. Det er det DevOps skal hjælpe os med.

-->

---
layout: default
class: devops-intro-slide dark-slide
---

<div class="status-badge general">GENERAL PRINCIPLE</div>
<div class="kicker">WORKSHOP 02 · ORIENTATION</div>

# What is<br><span class="accent">DevOps?</span>

<div class="devops-intro-lead">
  <span>DEVELOPMENT + OPERATIONS</span>
</div>

<div class="devops-loop" aria-label="The DevOps loop">
  <div class="devops-loop-stage development">
    <span class="devops-stage-number">01</span>
    <b>DEVELOPMENT</b>
    <ul>
      <li>Plan and code a change</li>
      <li>Build the application</li>
      <li>Test the expected behavior</li>
    </ul>
  </div>
  <div class="devops-loop-connector">
    <img class="devops-inf-logo" src="/DevOpsInfLogo.png" alt="DevOps infinity loop">
    <b>CONTINUOUS<br>FEEDBACK</b>
  </div>
  <div class="devops-loop-stage operations">
    <span class="devops-stage-number">02</span>
    <b>OPERATIONS</b>
    <ul>
      <li>Release and deploy</li>
      <li>Operate the machine</li>
      <li>Monitor real behavior</li>
    </ul>
  </div>
</div>

<br />
<br />
<br />

<div class="devops-beyond">
  <div class="devops-beyond-label"><span>ALSO DEVOPS</span><b>NOT COVERED TODAY</b></div>
  <ul aria-label="DevOps disciplines not covered today">
    <li>Automated Setup (IaC)</li>
    <li>Security / DevSecOps</li>
    <li>Issue reporting</li>
    <li>Team culture &amp; collaboration</li>
    <li>Coding Standards</li>
    <li>Documentation</li>
  </ul>
</div>

<div class="devops-intro-note">DevOps covers many practices and disciplines.
Today we focus on the software delivery flow: <strong>Code → Build → Test → Deploy.</strong></div>

<div class="slide-id">26</div>

<!--
Title: What is DevOps
Før vi går videre, lad os lige blive enige om hvad vi mener med DevOps i dag.

Development handler om at planlægge, implementere og verificere ændringer i software.

Operations handler om at få den software sikkert ud på den rigtige maskine, overvåge hvordan den opfører sig i drift, og samle feedback til næste ændring.

Det er også derfor man ofte illustrerer DevOps med uendelighedstegnet. Når software kommer ud i drift får vi ny viden. Måske finder vi fejl. Måske opdager vi noget der kan forbedres. Og så starter næste ændring.

Men det er en meget simplificeret definition. DevOps er i virkeligheden et kæmpe område.

Der er mange andre discipliner som ofte hører under DevOps. Infrastruktur, sikkerhed, samarbejde, dokumentation og så videre.

De er alle sammen vigtige.

Men hvis vi prøver at dække dem alle sammen i dag, så er vi her stadig i morgen.

Så når jeg siger DevOps i resten af præsentationen, så mener jeg primært denne del af DevOps:

Hvordan vi går fra kode til en verificeret release gennem Build, Test og Deploy.

Og det er især interessant i en verden hvor AI hjælper os med at skabe flere ændringer end nogensinde før.

-->

---
layout: default
class: old-way-slide dark-slide
---

<div class="kicker">WORKSHOP 02 · THE OLD WAY</div>

# Why <span class="accent">change?</span>

<div class="old-way-subtitle">Traditional software development in OT</div>

<div class="old-way-flow" aria-label="The old manual delivery flow">
  <div class="old-way-step">
    <span class="old-way-number">01</span>
    <mdi-account-hard-hat-outline />
    <b>ENGINEER</b>
  </div>
  <div class="old-way-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <div class="old-way-step">
    <span class="old-way-number">02</span>
    <mdi-file-edit-outline />
    <b>CODE CHANGE</b>
  </div>
  <div class="old-way-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <div class="old-way-step">
    <span class="old-way-number">03</span>
    <mdi-hammer-wrench />
    <b>BUILD<br>MANUALLY</b>
  </div>
  <div class="old-way-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <div class="old-way-step">
    <span class="old-way-number">04</span>
    <mdi-folder-multiple-outline />
    <b>COPY FILES<br>AROUND</b>
  </div>
  <div class="old-way-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <div class="old-way-step">
    <span class="old-way-number">05</span>
    <mdi-test-tube />
    <b>RUN TESTS<br>(IF ANY)</b>
  </div>
  <div class="old-way-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <div class="old-way-step">
    <span class="old-way-number">06</span>
    <mdi-package-variant-closed-check />
    <b>DEPLOY<br>MANUALLY</b>
  </div>
  <div class="old-way-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <div class="old-way-step warning">
    <span class="old-way-number">07</span>
    <mdi-help-circle-outline />
    <b>HOPE NOTHING<br>BROKE</b>
  </div>
</div>

<div class="old-way-pain">
  <div class="old-way-pain-label"><span>PAIN POINTS</span><b>COMMON CHALLENGES</b></div>
  <ul>
    <li><mdi-hammer-wrench /><span>Manual build steps</span></li>
    <li><mdi-monitor-multiple /><span>Different PC configurations</span></li>
    <li><mdi-test-tube-empty /><span>Missing tests</span></li>
    <li><mdi-undo-variant /><span>Difficult rollbacks</span></li>
    <li><mdi-help-circle-outline /><span>Hard to know what was deployed</span></li>
    <li><mdi-chart-line-variant /><span>Hard to scale</span></li>
  </ul>
</div>


<br />
<br />
<br />
<br />
<br />
<br />

<div class="why-devops-matters-takeaway" v-click>
  <blockquote><strong>If AI helps us create 10&times; more changes, we need a way to verify 10&times; more changes.</strong></blockquote>
</div>

<div class="slide-id">27</div>

<!--
Lad os prøve at kigge på hvordan softwarelevering ofte har fungeret historisk.

En ingeniør laver en ændring.
Projektet bygges lokalt.
Der kopieres måske nogle filer rundt.
Der køres måske nogle tests - måske ikke.
Og til sidst deployeres ændringen manualt.

Der er ikke nødvendigvis noget forkert i den proces.
Sådan er mange projekter blevet udviklet i årevis.
Men den giver nogle udfordringer:

Hvilken PC blev projektet bygget på?
Hvilke indstillinger havde den?
Hvilke tests blev kørt?
Kan vi genskabe præcis det samme resultat igen?
Og hvis noget går galt, hvor nemt er det så at rulle tilbage?

Så længe antallet af ændringer er lavt, kan vi ofte håndtere det.
Men når tempoet stiger, bliver det sværere.
Og det gælder især nu.
For hele pointen med Agentic Engineering er jo, at vi kan producere ændringer hurtigere.

[CLICK]

Hvis AI hjælper os med at lave 10 gange flere ændringer,
så har vi brug for en måde at verificere 10 gange flere ændringer.

Vi får ikke 10 gange flere timer til test.
Vi får ikke 10 gange flere commissioning engineers.
Derfor bliver vi nødt til at automatisere dele af build-, test- og release-processen.
Ikke fordi mennesker gør noget forkert.
<b>Men fordi mennesker ikke skalerer lige så godt som software</b>.

Samtidig har økonomien ved test ændret sig: når agenten hjælper med både kode og tests, bliver automatiseret test langt nemmere at retfærdiggøre - også i mindre OT-projekter.

Og det er præcis det problem CI/CD forsøger at løse.

-->

---
layout: default
class: devops-pipeline dark-slide
---

<div class="kicker">WORKSHOP 02 · DEVOPS</div>

<div class="delivery-heading combined-heading">
  <div>
    <h1>CI/CD<br><span class="accent">putting it together</span></h1>
    <p>From code change to controlled release.</p>
  </div>
  <div class="delivery-principle"><span>ONE SYSTEM</span><strong>ENGINEER CREATES THE CHANGE.<br>PIPELINE EXECUTES THE PROCESS.</strong></div>
</div>

<div class="delivery-combined-flow" aria-label="The combined DevOps delivery flow">
  <section class="delivery-region ci-region" aria-label="Continuous Integration">
    <div class="delivery-region-heading"><span>CONTINUOUS INTEGRATION</span><small>make the change trustworthy</small></div>
    <div class="delivery-region-flow ci-region-flow">
      <section class="delivery-flow-stage is-code">
        <span class="delivery-flow-number">01</span>
        <mdi-source-commit />
        <b>CODE</b>
        <small>engineer creates</small>
      </section>
      <div class="delivery-flow-arrow" aria-hidden="true"><mdi-arrow-right /></div>
      <section class="delivery-flow-stage is-ci">
        <span class="delivery-flow-number">02</span>
        <mdi-hammer-wrench />
        <b>BUILD</b>
        <small>repeatable output</small>
      </section>
      <div class="delivery-flow-arrow" aria-hidden="true"><mdi-arrow-right /></div>
      <section class="delivery-flow-stage is-ci">
        <span class="delivery-flow-number">03</span>
        <mdi-test-tube />
        <b>TEST</b>
        <small>expected behavior</small>
      </section>
      <div class="delivery-flow-arrow" aria-hidden="true"><mdi-arrow-right /></div>
      <section class="delivery-flow-stage is-verify">
        <span class="delivery-flow-number">04</span>
        <mdi-shield-check-outline />
        <b>VERIFY</b>
        <small>evidence recorded</small>
      </section>
    </div>
  </section>

  <div class="delivery-combined-handoff" aria-hidden="true">
    <span>VERIFIED SOFTWARE<br>BECOMES A<br>RELEASE CANDIDATE</span>
    <mdi-arrow-right />
  </div>

  <section class="delivery-region cd-region" aria-label="Continuous Delivery">
    <div class="delivery-region-heading"><span>CONTINUOUS DELIVERY</span><small>move it with control</small></div>
    <div class="delivery-region-flow cd-region-flow">
      <section class="delivery-flow-stage is-package">
        <span class="delivery-flow-number">05</span>
        <mdi-package-variant-closed />
        <b>PACKAGE</b>
        <small>traceable artifact</small>
      </section>
      <div class="delivery-flow-arrow" aria-hidden="true"><mdi-arrow-right /></div>
      <section class="delivery-flow-stage is-cd">
        <span class="delivery-flow-number">06</span>
        <mdi-clipboard-check-outline />
        <b>RELEASE</b>
        <small>ready for decision</small>
      </section>
      <div class="delivery-approval-slot">
        <mdi-arrow-right class="delivery-approval-arrow" aria-hidden="true" />
        <div class="delivery-inline-gate">
          <mdi-account-check-outline />
          <span>RELEASE DECISION</span>
        </div>
      </div>
      <section class="delivery-flow-stage is-deploy">
        <span class="delivery-flow-number">07</span>
        <mdi-upload-network-outline />
        <b>DEPLOY</b>
        <small>controlled target</small>
      </section>
      <div class="delivery-flow-arrow" aria-hidden="true"><mdi-arrow-right /></div>
      <section class="delivery-flow-stage is-monitor">
        <span class="delivery-flow-number">08</span>
        <mdi-chart-timeline-variant-shimmer />
        <b>MONITOR</b>
        <small>feeds the next change</small>
      </section>
    </div>
  </section>
</div>

<div class="delivery-feedback">
  <div class="delivery-footer-label"><mdi-chart-timeline-variant-shimmer /><span>FEEDBACK LOOP</span></div>
  <strong>Monitor what happened. Feed the next change.</strong>
</div>

<div class="slide-id">28</div>

<!--
Continuous Integration: hver ændring bygges, testes og verificeres, mens den stadig er lille. Hvis en agent laver 20 ændringer om dagen, gennemgår vi dem ikke manuelt - feedback skal ligge tæt på ændringen.

Man vil gerne forsøge at holde CI feedback loops små og agrænset, så de kan testes og verificeres individuelt. Det tvænger udvikleren/agenden til at indele i features og producerer bare god kvalitet kode.

Continuous Delivery (CD) pakker og releaser (f.eks. github),
Deployer til PLC, men næsten altid med et mennesker som godkender hvornår. I IT verdenen er det meget normalt at opdateringen kommer automatisk uden et mennesker godkender (eks. dette slide show til github pages. Opdateres auto ved et push til github). Dette passer ikke got i OT hvor det skal passe ind i produktionsplanlægning.
Til sidst har vi monitor delen som feeder de næste ændringer tilbage til vores CI og så får vi igen den her "timeglas effekt" som vi snakkede om i starten. 

Alt dette kalder vi CI/CD og senere har vi også en demo af det, men inden da skal vi snakker lidt om tooling.

-->

---
layout: default
class: tooling-matters-slide dark-slide
---

<div class="status-badge general">GENERAL PRINCIPLE</div>
<div class="kicker">WORKSHOP 02 · TOOLING</div>

# Why <span class="accent">Tooling Matters</span>

<div class="tooling-subtitle">Automation requires programmable access to engineering tools.</div>

<div class="tooling-access-grid" aria-label="Human-driven and pipeline-driven engineering workflows">
  <section class="tooling-workflow-panel gui-workflow-panel" aria-label="Human-driven workflow">
    <div class="tooling-panel-label">01 · HUMAN-DRIVEN WORKFLOW</div>
    <div class="tooling-panel-title"><mdi-monitor-dashboard /><b>GUI WORKFLOW</b></div>
    <div class="tooling-gui-window" v-click="1">
      <div class="tooling-window-bar"><span>ENGINEERING APPLICATION</span><i></i><i></i><i></i></div>
      <div class="tooling-step-list">
        <div class="tooling-step"><span>01</span><mdi-folder-open-outline /><b>OPEN PROJECT</b><span class="tooling-click-icon"><mdi-cursor-default-click-outline /></span></div>
        <div class="tooling-step-arrow"><mdi-arrow-down /></div>
        <div class="tooling-step"><span>02</span><mdi-tune-variant /><b>SELECT CONFIGURATION</b><span class="tooling-click-icon"><mdi-cursor-default-click-outline /></span></div>
        <div class="tooling-step-arrow"><mdi-arrow-down /></div>
        <div class="tooling-step"><span>03</span><mdi-hammer-wrench /><b>CLICK BUILD</b><span class="tooling-click-icon"><mdi-cursor-default-click-outline /></span></div>
        <div class="tooling-step-arrow"><mdi-arrow-down /></div>
        <div class="tooling-step"><span>04</span><mdi-text-box-search-outline /><b>READ RESULT</b><span class="tooling-click-icon"><mdi-cursor-default-click-outline /></span></div>
        <div class="tooling-step-arrow"><mdi-arrow-down /></div>
        <div class="tooling-step"><span>05</span><mdi-upload-network-outline /><b>CLICK TRANSFER</b><span class="tooling-click-icon"><mdi-cursor-default-click-outline /></span></div>
      </div>
      <div class="tooling-manual-cue"><mdi-cursor-default-click-outline /><span>REPEAT EACH HANDOFF BY HAND</span></div>
    </div>
    <p class="tooling-panel-note" v-click="1">Effective for engineering work, difficult for unattended execution.</p>
  </section>

  <div class="tooling-interface-bridge" v-click="2" aria-label="Complementary interfaces">
    <div class="tooling-bridge-box"><strong>GUI</strong><small>FOR PEOPLE</small></div>
    <mdi-arrow-down />
    <div class="tooling-bridge-caption">SAME<br>ENGINEERING<br>CAPABILITY</div>
    <mdi-arrow-down />
    <div class="tooling-bridge-box is-automation"><strong>CLI / API</strong><small>FOR AUTOMATION</small></div>
  </div>
  <section class="tooling-workflow-panel pipeline-workflow-panel" aria-label="Pipeline-driven workflow">
    <div class="tooling-panel-label">02 · PIPELINE-DRIVEN WORKFLOW</div>
    <div class="tooling-panel-title" v-click="2"><mdi-console-line /><b>PROGRAMMABLE INTERFACE</b></div>
    <div class="tooling-runner-shell" v-click="2">
      <div class="tooling-runner-bar"><mdi-source-branch /><span>PIPELINE RUNNER</span></div>
      <div class="tooling-runner-question"><mdi-help-circle-outline /><b>NEED A<br>PROGRAMMABLE INTERFACE</b></div>
    </div>
    <div class="tooling-cli-boundary" v-click="2">
      <div class="tooling-cli-label"><mdi-console-line /><b>CLI / API</b><small>ONE AUTOMATED BOUNDARY</small></div>
      <div class="tooling-automated-steps">
        <div><mdi-hammer-wrench /><b>BUILD</b></div>
        <div><mdi-test-tube /><b>TEST</b></div>
        <div><mdi-package-variant-closed /><b>PACKAGE</b></div>
        <div><mdi-upload-network-outline /><b>TRANSFER</b></div>
        <div><mdi-file-check-outline /><b>RETURN RESULT</b></div>
      </div>
    </div>
    <p class="tooling-panel-note" v-click="2">The same operation can be executed consistently every time.</p>
  </section>
</div>

<div class="tooling-takeaway" v-click="3">
<strong>Can your development environment be controlled programmatically?</strong> 
</div>

<div class="slide-id">29</div>

<!--
Vi har nu snakket om CI og CD.
Men der mangler stadig et vigtigt spørgsmål.
Hvordan får vi egentlig alt det her til at ske?
For en pipeline kan ikke trykke på musen.

Hvis vi tager en klassisk engineering-applikation.
Det kunne være Automation Studio.
Det kunne være TIA Portal.
Det kunne være Studio 5000.

Som menneske kan vi gøre en masse ting.
Vi kan åbne et projekt.
Vi kan vælge en konfiguration.
Vi kan starte et build.
Vi kan læse resultatet.
Vi kan overføre software til et target.
Og det fungerer faktisk rigtig godt.

GUI'er er lavet til mennesker.
De er optimeret til at vi kan udforske, forstå og arbejde med systemet.
Problemet opstår først når vi ønsker automation.
For en pipeline ved ikke hvad den skal klikke på.
Den kan ikke se knapper.
Den kan ikke læse dialogbokse.
Den kan ikke fortolke et build-vindue på samme måde som et menneske.

[CLICK]

Så hvis vi vil automatisere build, test, packaging og deployment...
så har vi brug for en anden type interface.
Ikke et interface til mennesker.
Men et interface til software.
Derfor ser vi ofte CLI'er og API'er.
De giver adgang til præcis de samme muligheder som GUI.
Bare på en måde som en pipeline kan forstå.


Og det leder os til den vigtigste pointe på hele sliden.
"Hvis et menneske skal klikke på det, kan en pipeline ikke automatisere det."
Det er selvfølgelig en lille simplificering.

Men grundideen er vigtig:
Hvis vi vil have DevOps.
Hvis vi vil have automatiske tests.
Hvis vi vil have Agentic Engineering.
Så skal de engineering-funktioner vi allerede har adgang til som mennesker...
også være tilgængelige programmatisk.
Og det er præcis her B&R kommer ind i billedet.

For lad os kigge på hvordan vi forsøger at gøre det i Automation Studio.
-->

---
layout: default
class: as-cli-intro-slide dark-slide
---

<div class="status-badge general">B&amp;R TOOLING</div>
<div class="kicker">WORKSHOP 02 · AS · DEMO ROADMAP</div>

# New <span class="accent">as CLI</span>

<div class="as-cli-subtitle">One programmable interface for pipelines, agents, and engineers.</div>

<div class="as-cli-consumer-row" aria-label="Consumers of as">
  <article class="as-cli-consumer-card as-cli-consumer-devops" v-click="1">
    <div class="as-cli-consumer-icon"><mdi-source-branch /></div>
    <div class="as-cli-consumer-copy">
      <span>01 · CONSUMER</span>
      <b>DEVOPS PIPELINE</b>
    </div>
    <mdi-arrow-down class="as-cli-consumer-arrow" />
  </article>
  <article class="as-cli-consumer-card as-cli-consumer-engineer" v-click="1">
    <div class="as-cli-consumer-icon"><mdi-account-hard-hat-outline /></div>
    <div class="as-cli-consumer-copy">
      <span>02 · CONSUMER</span>
      <b>ENGINEER</b>
    </div>
    <mdi-arrow-down class="as-cli-consumer-arrow" />
  </article>
  <article class="as-cli-consumer-card as-cli-consumer-agent" v-click="1">
    <div class="as-cli-consumer-icon"><mdi-robot-outline /></div>
    <div class="as-cli-consumer-copy">
      <span>03 · CONSUMER</span>
      <b>AI AGENT</b>
    </div>
    <mdi-arrow-down class="as-cli-consumer-arrow" />
  </article>
</div>

<div class="as-cli-core-row" aria-label="as programmable tool layer">
  <section class="as-cli-core" aria-label="as command-line tool">
    <div class="as-cli-core-topline"><span>PROGRAMMABLE TOOL LAYER</span><small>B&amp;R ENGINEERING ACCESS</small></div>
    <div class="as-cli-terminal-line"><span>&gt;_</span> <strong>as</strong></div>
    <div class="as-cli-core-name">AUTOMATION STUDIO COMMAND LINE INTERFACE</div>
  </section>
</div>

<div class="as-cli-roadmap" aria-label="as demonstration roadmap">
  <div class="as-cli-capability-grid">
    <article class="as-cli-capability-card as-cli-capability-build" v-click="1">
      <div class="as-cli-capability-head"><span>01</span><mdi-hammer-wrench /></div>
      <b class="as-cli-capability-name">BUILD</b>
      <div class="as-cli-capability-purpose">Compile the project</div>
      <div class="as-cli-command-stack">
        <div class="as-cli-command"><span>&gt;</span><span><strong>as</strong> build</span></div>
        <div class="as-cli-command"><span>&gt;</span><span><strong>as</strong> build sim</span></div>
      </div>
    </article>
    <article class="as-cli-capability-card as-cli-capability-test" v-click="1">
      <div class="as-cli-capability-head"><span>02</span><mdi-test-tube /></div>
      <b class="as-cli-capability-name">TEST INTERACTION</b>
      <div class="as-cli-capability-purpose">Set inputs and inspect behavior</div>
      <div class="as-cli-command-stack">
        <div class="as-cli-command"><span>&gt;</span><span><strong>as</strong> var write ...</span></div>
        <div class="as-cli-command"><span>&gt;</span><span><strong>as</strong> var read ...</span></div>
      </div>
    </article>
    <article class="as-cli-capability-card as-cli-capability-package" v-click="1">
      <div class="as-cli-capability-head"><span>03</span><mdi-package-variant-closed /></div>
      <b class="as-cli-capability-name">PACKAGE</b>
      <div class="as-cli-capability-purpose">Create an installation package</div>
      <small class="as-cli-capability-sublabel">PROJECT INSTALLATION PACKAGE</small>
      <div class="as-cli-command-stack">
        <div class="as-cli-command"><span>&gt;</span><span><strong>as</strong> build pip --output ...</span></div>
      </div>
    </article>
    <article class="as-cli-capability-card as-cli-capability-transfer" v-click="1">
      <div class="as-cli-capability-head"><span>04</span><span class="as-cli-capability-icon"><mdi-upload-network-outline /></span></div>
      <b class="as-cli-capability-name">TRANSFER</b>
      <div class="as-cli-capability-purpose">Transfer to a target</div>
      <div class="as-cli-command-stack">
        <div class="as-cli-command"><span>&gt;</span><span><strong>as</strong> transfer online --ip ...</span></div>
      </div>
    </article>
    <article class="as-cli-capability-card as-cli-capability-diagnostics" v-click="1">
      <div class="as-cli-capability-head"><span>05</span><mdi-file-search-outline /></div>
      <b class="as-cli-capability-name">DIAGNOSTICS</b>
      <div class="as-cli-capability-purpose">Read controller logbook entries</div>
      <div class="as-cli-command-stack">
        <div class="as-cli-command"><span>&gt;</span><span><strong>as</strong> logbook read</span></div>
      </div>
    </article>
  </div>
</div>

<div class="slide-id">30</div>

<!--
KORT (ca. 1 min) - Lars viste as CLI fra agentens side. Det er præcis det samme værktøj, pipelinen bruger.

Et programmerbart interface til Automation Studio. Ikke en DevOps-platform, ikke en agent, ikke en erstatning for AS.
Den samme funktionalitet kan bruges af en ingeniør, en pipeline og en AI-agent.

(peger på capabilities)
Build · var read/write · PIP-pakke · transfer · logbook.
Det er nok til en overraskende stor del af en DevOps pipeline - og det er det, vi bruger i demoerne nu.
-->

---
layout: default
class: hmi-testing-slide dark-slide
---

<div class="status-badge demonstrator">DEMO 1 / 3</div>
<div class="kicker">HMI VERIFICATION</div>

# Test the HMI <span class="accent">like an operator</span>

<p class="hmi-testing-subtitle">Automated checks of real operator workflows.</p>

<div class="hmi-testing-flow" aria-label="Operator workflow from action to verified result">
  <article class="hmi-testing-card is-user">
    <div class="hmi-testing-card-head"><span>01</span><mdi-account-outline /></div>
    <div><small>USER ACTION</small><strong>Press Start</strong></div>
  </article>
  <div class="hmi-testing-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <article class="hmi-testing-card is-hmi">
    <div class="hmi-testing-card-head"><span>02</span><mdi-monitor-dashboard /></div>
    <div><small>HMI</small><strong>Button changes state</strong></div>
  </article>
  <div class="hmi-testing-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <article class="hmi-testing-card is-plc">
    <div class="hmi-testing-card-head"><span>03</span><mdi-cog-outline /></div>
    <div><small>PLC</small><strong>Machine reacts</strong></div>
  </article>
  <div class="hmi-testing-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <article class="hmi-testing-card is-result">
    <div class="hmi-testing-card-head"><span>04</span><mdi-check-circle-outline /></div>
    <div><small>RESULT</small><strong>Expected behavior verified</strong></div>
  </article>
</div>

<div class="hmi-testing-takeaway">
  <mdi-shield-check-outline />
  <strong>Every software change can automatically prove that the operator workflow still works.</strong>
</div>

<div class="hmi-testing-examples">
  <span>EXAMPLES</span>
  <p>Start machine &bull; Change recipe &bull; Acknowledge alarm &bull; Verify status indication</p>
</div>

<div class="slide-id">36</div>

<!--
Den første demo handler om noget som traditionelt har været svært at automatisere.
Nemlig HMI-verifikation.

(peger på flowet)

Tidligere talte vi om unit tests, integration tests og PLC tests.
Men i sidste ende er det jo ikke en PLC der bruger maskinen.
Det er en operatør.
Og derfor er det også interessant at kunne teste de workflows som operatøren faktisk bruger.

For eksempel:
- kan maskinen startes?
- kan en alarm kvitteres?
- kan en recept ændres?
- vises den rigtige status på skærmen?

Normalt ville en person skulle klikke sig igennem disse scenarier manuelt.

Men præcis som vi kan automatisere build og test af software, kan vi også automatisere brugerinteraktionen med HMI'et.

Det betyder at hver softwareændring automatisk kan kontrollere at de vigtigste operator-workflows stadig fungerer.

Det er præcis det jeg vil vise nu.

Til dette bruger vi et cli fra microsoft som hedder playwright.
For demoens skyld åbner jeg browseren og har lagt nogle animationer ind over. I en rigtig pipeline bille den normalt køre headless i en terminal.

npm run test:demo
Hvis det skulle køre headless kan man bare skrive:
npm run test:hmi

Transition:
Now that we can verify the operator workflow, let's automate the implementation workflow too.
-->

---
layout: default
class: factory-slide dark-slide
---

<div class="status-badge demonstrator">DEMO 2 / 3</div>
<div class="kicker">WORKSHOP 02 · WHAT A CLI ENABLES</div>

# The software<br><span class="accent">factory</span>

<p class="factory-subtitle">When Automation Studio is programmable, the whole loop can run on a build server: from issue to pull request.</p>

<SoftwareFactory />

<div class="factory-takeaway" v-click="4">
  <mdi-console-line />
  <strong>A programmatic interface enables automated workflows. <span class="accent">The human still owns the merge.</span></strong>
</div>

<div class="slide-id">31</div>

<!--
Når Automation Studio kan styres programmatisk, åbner det for noget der rækker ud over en klassisk pipeline.

[CLICK]
Et menneske skriver et issue: hvad er behovet, og hvorfor. Når det er klart nok, sætter man et label på - f.eks. "agent-ready". Det label er i sig selv en gate.

[CLICK]
En build server holder øje med nye issues. Den henter issuet og repoet ned, og en agent går i gang:
Den implementerer ændringen og skriver tests, guidet af de skills og MCP-servere Lars viste.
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
class: machine-demo-slide dark-slide
---

<div class="status-badge demonstrator">DEMO 3 / 3</div>
<div class="kicker">FULL CI/CD PIPELINE · LIVE RELEASE</div>

# From pull request<br><span class="accent">to the machine</span>

<div class="machine-demo-subtitle">Merge one pull request, tag the commit, and watch the full pipeline build, test, package, release, and deliver the update.</div>

<div class="machine-demo-meta">
  <span>PROJECT IN GITHUB</span>
  <span class="machine-demo-path">.\EventAiAndDevOps\DevOps\DevOpsDemo</span>
</div>

<div class="machine-demo-machine">
  <BottleConveyor state="running" :count="42" />
</div>

<div class="slide-id">33</div>

<!--
So far we have automated an operator test and seen a software factory create a pull request.
Now let's take that human-approved change through the final release pipeline and onto the machine.

The orange juice machine is the physical target for this demonstration.
Det er selvfølgelig et demo-projekt.
Men idéen er præcis den samme som på en rigtig maskine.
Vi har et Automation Studio projekt.
Vi har software.
Vi har en HMI.
Og vi har et ønske om at kunne levere ændringer på en reproducerbar måde.
I stedet for at snakke om det, lad os prøve at gøre det.

[skift til GitHub]

Jeg vil nu lave et release.
Det eneste jeg gør er at oprette et tag og pushe det til GitHub.
Og læg mærke til hvad der sker bagefter.
For her overtager pipelinen arbejdet.
Ikke mig.

[opret tag og push]

Nu starter GitHub workflowet.
Hvis vi åbner Actions-fanen kan vi følge det live.
Det her er vores digitaliserede proces.
Alle de manuelle trin vi tidligere snakkede om...
de er nu beskrevet som et workflow.

[vis workflow]

I praksis sker der nu flere ting.
Projektet bliver bygget.
Der bliver kørt automatiske tests.
Der oprettes et release.
Der genereres artifacts.
Og til sidst publiceres resultatet.
Alt sammen uden at jeg skal logge ind på en build-maskine eller huske hvilke trin der skal køres.

[vis .github/workflows]

Det interessante er faktisk ikke GitHub.
GitHub kunne lige så godt være Gitlab, Azure DevOps, Jenkins eller noget helt tredje.
Det interessante er at processen nu er beskrevet som kode.
Hvis en kollega kloner projektet.
Så får de præcis den samme proces.
Hvis vi kører den i morgen.
Så får vi præcis den samme proces.
Hvis vi kører den om seks måneder.
Så får vi stadig præcis den samme proces.
Det er det der gør den reproducerbar.

[vis de enkelte steps mens workflowet kører]

Læg mærke til at vi producerer mere end bare software.
Vi producerer også evidence.
Vi kan se hvad der blev bygget.
Hvilke tests der blev kørt.
Og om de bestod.
Det er præcis det CI/CD giver os.
Ikke bare automation.
Men sporbarhed.
Når workflowet er færdigt, ligger resultatet klar på release-serveren.
Herfra kan et target hente præcis den version vi lige har bygget.
Det bliver især interessant når man har mange identiske installationer.
Eller når man skal vide præcis hvilken version der blev installeret hvor.
For så er der ikke længere tvivl om hvad der kører.

Der findes ét build.
Ét artifact.
Én version.
Og alle ved hvor det kommer fra.

Transition:
We have now automated the journey from an issue to a tested update on a machine.
So where is the practical place to start?

-->

---
layout: default
class: devops-mountain-slide dark-slide
---

<div class="kicker">THE FIRST LOOP · PRACTICAL START</div>

# How to <span class="accent">get started</span>

<p class="mountain-subtitle">One step at a time</p>

<section class="mountain-stage" aria-label="DevOps journey from today's workflow to full CI/CD">
  <div class="mountain-visual">
    <div class="mountain-distant" aria-hidden="true"></div>
    <div class="mountain-main" aria-hidden="true"></div>
    <div class="mountain-facet" aria-hidden="true"></div>
    <div class="mountain-grid" aria-hidden="true"></div>
    <div class="mountain-trail" aria-hidden="true"></div>
    <div class="mountain-origin">
      <mdi-account-hard-hat-outline />
      <strong>TODAY</strong>
      <small>Current workflow</small>
    </div>
    <article class="mountain-checkpoint checkpoint-git">
      <span class="mountain-checkpoint-marker">01</span>
      <div class="mountain-checkpoint-label"><strong>GIT</strong><small>versioned project</small></div>
    </article>
    <article class="mountain-checkpoint checkpoint-build">
      <span class="mountain-checkpoint-marker">02</span>
      <div class="mountain-checkpoint-label"><strong>AS CLI</strong><small>Automate engineering tasks</small></div>
    </article>
    <article class="mountain-checkpoint checkpoint-test">
      <span class="mountain-checkpoint-marker">03</span>
      <div class="mountain-checkpoint-label"><strong>TEST</strong><small>Start with 1 test</small></div>
    </article>
    <article class="mountain-checkpoint checkpoint-evidence">
      <span class="mountain-checkpoint-marker">04</span>
      <div class="mountain-checkpoint-label"><strong>RELEASE</strong><small>Deployment package (PIP)</small></div>
    </article>
    <article class="mountain-checkpoint checkpoint-release">
      <span class="mountain-checkpoint-marker">05</span>
      <div class="mountain-checkpoint-label"><strong>Automate</strong><small>Pipeline execution</small></div>
    </article>
    <div class="mountain-summit">
      <span class="mountain-flag-pole" aria-hidden="true"></span>
      <span class="mountain-flag-pennant" aria-hidden="true"></span>
      <div class="mountain-summit-copy">
        <strong>FULL CI/CD</strong>
        <em>Repeatable and automated delivery</em>
      </div>
    </div>
  </div>
  <aside class="mountain-statement">
    <span class="mountain-statement-label">THE POINT IS PROGRESS</span>
    <strong>Don't start at<br> the summit.</strong>
    <b>Take the next step.</b>
  </aside>
</section>

<div class="mountain-footer">
  <span>Every organization starts from a different place.</span>
  <b>Success comes from taking the next step, not from reaching the summit immediately.</b>
</div>

<div class="slide-id">35</div>

<!--
The goal of DevOps is not to build a perfect CI/CD system overnight.

The goal is to make one engineering workflow more repeatable than it was yesterday.

Start with Git.
Then automate a build.
Then add one meaningful test.
Then capture evidence.
Then automate release activities.

Every step creates value.
-->

---
layout: default
class: working-in-progress dark-slide
---

<div class="status-badge progress">IN PROGRESS</div>
<div class="kicker">WHAT WE ARE WORKING ON</div>

# Work <span class="accent">in progress.</span>

<p class="working-lead">The tooling is taking shape. The next proof comes from using it in real customer workflows.</p>

<div class="working-streams">
  <article class="working-stream" v-click>
    <div class="working-stream-head"><span>01</span><mdi-docker /><small>PLATFORM SUPPORT</small></div>
    <h2>Automation Studio<span> in Docker</span></h2>
    <p class="working-stream-copy">Containerize engineering tools to simplify setup, improve integration, and ensure consistent execution across pipelines and agent workflows.</p>
    <div class="working-stream-status"><i></i><span>IN DEVELOPMENT</span></div>
  </article>
  <article class="working-stream" v-click>
    <div class="working-stream-head"><span>02</span><mdi-package-variant-closed /><small>PROJECT DEPENDENCIES</small></div>
    <h2>Package Manager</h2>
    <p class="working-stream-copy">Make project dependencies easier to discover, manage, and install, including technology packages and hardware-specific files.</p>
    <div class="working-stream-status"><i></i><span>IN DEVELOPMENT</span></div>
  </article>
</div>

<br/>

<div class="working-principle" v-click>
  <div class="working-principle-title"><strong>Where should we focus next?</strong></div>
  <p>Do you have suggestions for our next priorities?</p>
</div>

<div class="slide-id">36</div>

<!--

Lad mig slutte af med at være lidt ærlig.
Vi står ikke her fordi vi synes vi har løst DevOps i industriel automation.
Vi står her fordi vi synes vi er kommet langt nok til at begynde at bruge det i praksis.
Vi har tooling.
Vi har workflows.
Vi har demoer.
Vi har kunder som er interesserede.
Men vi har også lært at nogle ting stadig gør det unødigt svært.

[CLICK]

Den første ting vi arbejder på er Automation Studio i Docker.
Hvis vi ser på hvordan moderne softwareudvikling foregår i IT-verdenen, så forventer man næsten at kunne starte et nyt miljø med én kommando.

Samme version.
Samme dependencies.
Samme setup.
Hver gang.

Det er ekstremt attraktivt når man arbejder med CI/CD, build-servere og AI-agenter.
For jo mindre miljøet betyder, desto lettere bliver automation.
Men det er også et svært problem.
Automation Studio er ikke designet til at være en cloud-native applikation fra starten.
Så det her er noget vi aktivt undersøger og arbejder med.

[CLICK]

Den anden ting er package management.
Hvis vi ser på moderne softwareprojekter, så er dependencies noget man næsten tager for givet.
Man skriver hvad projektet afhænger af.
Og systemet finder, henter og installerer det.
I automation er virkeligheden ofte mere kompliceret.
Technology packages.
Hardware beskrivelser.
Firmware versioner.
Specialkomponenter.
Mange af os har prøvet at få et projekt og bruge en halv dag på at finde alt det der mangler før det kan bygge.
Det er præcis den oplevelse vi gerne vil forbedre.

[CLICK]

Og det er nok faktisk den vigtigste del af sliden.
Vi tror vi er på den rigtige vej.
Men vi er mindst lige så interesserede i at høre hvad I synes.
For kunden bruger systemet på en måde som vi aldrig selv kan simulere.
Så hvis I skulle vælge:
Hvad ville skabe mest værdi for jer?
Hvad er den største barriere for at komme i gang?
Hvad mangler vi?
For den næste fase handler ikke kun om at bygge tooling.
Den handler om at lære hvordan værktøjerne bliver brugt i virkeligheden.

Transition:
Og med det vil vi meget gerne høre hvad I tænker.

-->

---
layout: default
class: questions-slide dark-slide
---

<script setup>
const qrSrc = `${import.meta.env.BASE_URL}qr-event-site.svg`
</script>

<div class="kicker">CLOSING · OPEN DISCUSSION</div>

# Questions?
<br />
<div class="questions-hero">
  <div class="questions-mark" aria-hidden="true"><span>OPEN FLOOR</span><b>?</b></div>
  <div class="questions-hero-copy">
    <span>OVER TO YOU</span>
    <strong>Open questions &amp; discussion</strong>
    <p>Agents, MCP, as CLI, DevOps &ndash; ask anything.</p>
  </div>
</div>

<a class="questions-qr" href="https://brdk-public.github.io/EventAiAndDevOps/" target="_blank" rel="noreferrer">
  <img :src="qrSrc" alt="QR code linking to brdk-public.github.io/EventAiAndDevOps" />
  <span>SLIDES + MATERIALS</span>
  <small>brdk-public.github.io/EventAiAndDevOps</small>
</a>

<div class="questions-footer"><span>THANK YOU</span><i></i><b>B&amp;R INDUSTRIAL AUTOMATION &middot; AGENTIC ENGINEERING + DEVOPS</b></div>

<div class="slide-id">37</div>

---
layout: default
---

<script setup>
const materialsLink = import.meta.env.BASE_URL === '/'
  ? '/mcp-overview'
  : `${import.meta.env.BASE_URL}#/mcp-overview`
</script>

<div class="materials-slide">
<div class="materials-intro">
  <div class="eyebrow">EVENT RESOURCES</div>
  <h1>Materials <span class="accent">&amp; Links</span></h1>
  <p>Everything from today's AI and DevOps event, in one place.</p>
</div>

<div class="materials-links">
  <a class="materials-link" href="https://github.com/BRDK-Public/EventAiAndDevOps" target="_blank" rel="noreferrer">
    <span class="materials-link-number">01</span>
    <span class="materials-link-main">
      <strong>BRDK-Public/EventAiAndDevOps</strong>
      <small>Event repository</small>
    </span>
    <span class="materials-link-action">OPEN</span>
  </a>
  <a class="materials-link" :href="materialsLink" target="_blank" rel="noreferrer">
    <span class="materials-link-number">02</span>
    <span class="materials-link-main">
      <strong>MCP SERVER OVERVIEW</strong>
      <small>SLIDE 17</small>
    </span>
    <span class="materials-link-action">OPEN</span>
  </a>
</div>
</div>

---
layout: default
class: devops-cover ai-workshop-cover dark-slide
---

<div class="devops-chapter">B</div>

<div class="kicker">APPENDIX</div>

# Backup<br><span class="accent">slides</span>

<p class="devops-cover-copy">Deep dives for questions. Not part of the main flow.</p>

---
layout: default
class: agenda-slide dark-slide
---

<div class="kicker">TODAY · DEVOPS WORKSHOP</div>

<div class="agenda-layout">
  <div class="agenda-intro" v-motion :initial="{ opacity: 0, x: -24 }" :enter="{ opacity: 1, x: 0 }">
    <h1>DevOps in<br><span class="accent">industry.</span></h1>
    <p class="agenda-lead">From a controlled change to verified behavior on a running machine.</p>
    <div class="agenda-event-mark">
      <span>06</span>
      <div><b>DELIVERY STEPS</b><small>ISSUE · BUILD · TEST · RELEASE</small></div>
    </div>
  </div>

  <div class="agenda-timeline" v-motion :initial="{ opacity: 0, x: 28 }" :enter="{ opacity: 1, x: 0, transition: { delay: 220 } }">
    <div class="agenda-row is-session">
      <time>01</time><i aria-hidden="true"></i><div><b>What is DevOps?</b><small>Code · build · test · deploy</small></div>
    </div>
    <div class="agenda-row">
      <time>02</time><i aria-hidden="true"></i><div><b>Why change?</b><small>Confidence must scale with change</small></div>
    </div>
    <div class="agenda-row is-session">
      <time>03</time><i aria-hidden="true"></i><div><b>Automate with as CLI</b><small>Programmatic access to Automation Studio</small></div>
    </div>
    <div class="agenda-row is-session">
      <time>04</time><i aria-hidden="true"></i><div><b>Test the HMI like an operator</b><small>Playwright · Start · Stop · Verify</small></div>
    </div>
    <div class="agenda-row">
      <time>05</time><i aria-hidden="true"></i><div><b>Run a software factory</b><small>Issue · agent · evidence-backed PR</small></div>
    </div>
    <div class="agenda-row is-session">
      <time>06</time><i aria-hidden="true"></i><div><b>Deploy to the machine</b><small>Full tests · package · release · update</small></div>
    </div>
  </div>
</div>

<!--
This is the route through the DevOps part of the workshop.

We will start by defining DevOps, then look at why the way we deliver industrial software has to change.

The automation starts with programmatic access through as CLI. From there we can verify operator workflows in the HMI, automate implementation through a software factory, and finish by releasing a tested update to the machine.

The important idea is that every step leaves evidence: a build result, a passing test, a screenshot, a pull request, or a versioned release.
-->

---
layout: default
class: as-cli-demo-slide dark-slide
---

<div class="kicker">AS-CLI DEVELOPMENT · DEVOPS IN PRACTICE</div>

# How <span class="accent">as CLI</span> tests itself

<div class="as-cli-devops-flow" aria-label="as development test gates">
  <article class="as-cli-devops-gate as-cli-devops-unit">
    <div class="as-cli-devops-gate-head"><span>01 · FAST GATE</span><mdi-test-tube /></div>
    <b class="as-cli-devops-gate-name">PURE UNIT TESTS</b>
    <p>Fast tests of isolated logic, with no live Automation Studio</p>
    <code>.\tests\run-tests.ps1</code>
    <br />
  </article>
  <div class="as-cli-devops-arrow" aria-hidden="true"><span>THEN</span><mdi-arrow-right /></div>
  <article class="as-cli-devops-gate as-cli-devops-integration">
    <div class="as-cli-devops-gate-head"><span>02 · REAL SYSTEM</span><mdi-monitor-eye /></div>
    <b class="as-cli-devops-gate-name">INTEGRATION TESTS</b>
    <p>Slower tests that verify the complete system up against an Automation Studio simulator </p>
    <code>.\tests\run-integration-tests.ps1</code>
    <br />
  </article>
</div>

<div class="as-cli-devops-result">
  <mdi-shield-check-outline />
  <span>PASS / FAIL</span>
  <strong>Protects quality. Builds confidence. Catches issues early.</strong>
</div>

<div class="slide-id">34</div>

<!--
KORT VERSION (ca. 3 min)

Første demo er fra udviklingen af as CLI selv.

Unit tests: hurtige tests af isoleret logik (ca. 2 s). Kør dem live.

Integration tests: alle as-kommandoer mod et Automation Studio testprojekt (ca. 1,5 min). Kør dem IKKE live - vis resultatet fra seneste kørsel.

Pointe: hurtige gates først, langsomme gates bagefter. Et GitHub workflow kører dem automatisk før release - det ser vi i næste demo.
-->

---
layout: default
class: as-help-boot-slide dark-slide
---

<div class="kicker">AS-HELP MCP · FIRST BOOT · 03 MIN</div>

# AS-Help MCP:<br><span class="accent">index once, serve locally</span>

<div class="as-help-boot-grid">
  <figure class="as-help-boot-visual" v-click>
    <div class="as-help-image-frame"><img src="/as-help-mcp.png" alt="AS-Help MCP GitHub quick-start configuration for a local server"></div>
    <figcaption><span>LOCAL KNOWLEDGE CONNECTOR</span><b>br-automation-community/as-help-mcp</b><small>Rust server · installed Automation Studio help · LanceDB</small></figcaption>
  </figure>
  <section class="as-help-boot-process">
    <div class="as-help-process-heading"><span>FIRST BOOT</span><small>BUILD THE INDEX · THEN SERVE QUERIES</small></div>
    <div class="as-help-stage-list">
      <div class="as-help-stage" v-click>
        <span class="as-help-stage-number">01</span><mdi-file-tree-outline />
        <div><b>READ LOCAL HELP</b><small>Walk the installed AS Help HTML tree.</small></div>
        <strong>INGEST</strong>
      </div>
      <div class="as-help-stage" v-click>
        <span class="as-help-stage-number">02</span><mdi-database-search-outline />
        <div><b>BUILD FTS INDEX</b><small>Tokenize titles and content for keyword ranking.</small></div>
        <strong>RANK</strong>
      </div>
      <div class="as-help-stage" v-click>
        <span class="as-help-stage-number">03</span><mdi-map-marker-path />
        <div><b>PERSIST METADATA</b><small>Keep page_id, title, file_path, and breadcrumb_path.</small></div>
        <strong>ANCHOR</strong>
      </div>
      <div class="as-help-stage ready" v-click>
        <span class="as-help-stage-number">04</span><mdi-check-circle-outline />
        <div><b>FTS READY</b><small>Keyword search works while optional semantic loading continues.</small></div>
        <strong>SERVE</strong>
      </div>
    </div>
    <div class="as-help-index-record" v-click>
      <div class="as-help-record-heading"><span>SEARCH RECORD</span><small>metadata stays attached to the hit</small></div>
      <div class="as-help-record-grid"><code>page_id</code><b>&lt;returned page id&gt;</b><code>breadcrumb</code><span>Motion &gt; ... &gt; MC_BR_MoveAbsolute</span><code>preview</code><span>short description of the context</span></div>
    </div>
    <div class="as-help-query-flow">
      <div class="as-help-query-heading"><span>AGENT QUERY</span><strong>FTS · KEYWORD RANKING</strong></div>
      <div class="as-help-query-line"><code>search_help</code><span>query: "MC_BR_MoveAbsolute"</span></div>
      <div class="as-help-top-result"><b>#1</b><span>highest-ranked match</span><strong>page_id + breadcrumb + preview</strong></div>
      <div class="as-help-retrieve"><code>get_page_by_id</code><span>page_id</span><b>-&gt; full text + metadata + online URL</b></div>
    </div>
  </section>
</div>

<div class="as-help-boot-takeaway" v-click><span>THE PRO AND THE CON</span><strong>Only reflect what you have installed locally</strong> </div>

<div class="slide-id">B1</div>

<!--
Vi vil gerne reklamere lidt for vores egen AS-Help MCP der ligger tilgængelig på GitHub. Vi synes selv den er MEGA god!
Første gang AS-Help MCP starter, læser den den lokale Automation Studio help folder og bygger et søgeindeks. Den gemmer ikke kun søgetekst, men også page_id, titel, filsti og breadcrumb, så et hit kan følges tilbage til den rigtige side.

[CLICK]
[CLICK]
[CLICK]
[CLICK]
[CLICK]

FTS, full-text search, er klar. <b>Semantisk søgning kan være et senere, valgfrit lag.</b> 

Vi synes at FTS virker så godt, at vi ikke rigtigt har brugt embedding modeller og vector-databasen, men man kan nemt smide sin egen embedding model på, og så få semantisk søgning sammen med FTS. Det kan spare på tokens og give mere akkurate søgninger, da hele konteksten indgår i søgningen, og ikke kun keywords.

Det vigtige i agent-flowet er, at search_help ikke foregiver at være hele svaret: den returnerer et rangeret hit med page_id, breadcrumb og en kort preview.

[CLICK]


Agenten bruger derefter page_id i get_page_by_id for at hente den fulde tekst, metadata og eventuelt online-help URL. Det er en enkel, sporbar to-trins kontrakt: find den bedste adresse, hent derefter evidensen.

[CLICK]

Da <b>projektet er opensource</b>, kan det nemt kopieres til andre hjælpesystemer fra f.eks en tredjepart. Det skal i være velkomne til!

Til mange ting synes vi at det er en fordel, at MCP-serveren KUN har adgang til din lokale hjælp, og derfor ikke til teknologier du ikke har installeret eller nyere versioner du ikke bruger. Den kan selvfølgelig ikke bruge hele B&Rs katalog som data, men hvis den kun skal forholde sig til din maskine, så er det jo også tit det bedste. 

transition: Hvis man har brug for overkomplete viden kan man bruge den officielle B&R MCP-server
-->

---
layout: default
class: skill-matrix-slide dark-slide
---

<div class="kicker">SKILL DESIGN · 02 MIN</div>

# The four categories of<br><span class="accent">skills</span>

<div class="skill-axes">
  <div class="skill-axis"><mdi-lightbulb-auto-outline /><b>MODEL-INVOKED</b><small>discoverable — the agent loads it when the task needs it</small></div>
  <div class="skill-axis"><mdi-play-box-outline /><b>USER-INVOKED</b><small>invoked — you call it deliberately, like a saved prompt</small></div>
  <div class="skill-axis"><mdi-database-off-outline /><b>STATELESS</b><small>one shot, no memory between runs</small></div>
  <div class="skill-axis"><mdi-database-sync-outline /><b>STATEFUL</b><small>carries progress across turns and files</small></div>
</div>

<div class="skill-matrix">
  <article class="skill-quadrant" v-click>
    <span class="skill-tags">MODEL-INVOKED <i>·</i> STATELESS</span>
    <b>event-script skill for mappView</b>
    <small>Picked up automatically when writing HMI scripts for mappView.</small>
  </article>
  <article class="skill-quadrant" v-click>
    <span class="skill-tags">MODEL-INVOKED <i>·</i> STATEFUL</span>
    <b>domain-modeling skill</b>
    <small>Picked up automatically when discussing codebase terminology, consuming and editing a CONTEXT.md</small>
  </article>
  <article class="skill-quadrant" v-click>
    <span class="skill-tags">USER-INVOKED <i>·</i> STATELESS</span>
    <b>triage skill for GitHub issues</b>
    <small>You invoke it on a ticket. Same procedure every time, nothing carried over.</small>
  </article>
  <article class="skill-quadrant" v-click>
    <span class="skill-tags">USER-INVOKED <i>·</i> STATEFUL</span>
    <b>grill-with-docs skill</b>
    <small>You start it when describing a new feature. A CONTEXT.md and ADR.md is stored to document decisions for future runs.</small>
  </article>
</div>

<div class="skill-matrix-takeaway" v-click>
  <mdi-set-split /> <b>Model-invoked vs user-invoked</b> is about <i>how it is triggered</i><span>·</span><b>stateless vs stateful</b> is about <i>what it remembers</i>
</div>

<figure class="skill-invocation-shot" v-click>
  <img src="/skill-invocation.png" alt="SKILL.md frontmatter with disable-model-invocation set to true">
  <figcaption>One line in the frontmatter turns a <b>model-invoked</b> skill into a <b>user-invoked</b> skill</figcaption>
</figure>

<div class="slide-id">B2</div>

<!--
Skills falder i to uafhængige dimensioner.

<b>Første dimension</b> er, hvordan de aktiveres. 

<b>Et model-invoked skill</b> ligger fremme og bliver loadet af agenten selv, når agenten mener at indholdet er relevant for den arbejde. 

<b>Et user-invoked skill</b> kalder du bevidst, som en gemt prompt for at udføre en bestemt handling eller rutine.


<b>Anden dimension</b> er, om de husker noget fra gang til gang. Et stateless skill kører én gang og glemmer. Et stateful skill bygger op og genbruger tidligere outputs i fremtidige sessioner.


De to dimensioner kombineres frit, så du får fire typer af skills. Vælg bevidst, når du designer et nyt skill. Her er et par eksempler:

[CLICK]
Event script skill til MappView. Det er <b>model-invoked</b>, fordi agenten selv skal kunne fremkalde information om eventscripts hvis den skal rette eller lave nye scripts. Det er <b>stateless</b> fordi det ikke producerer noget information til fremtidige kald.

[CLICK]
Domain-modelling skillet er også <b>model-invoked</b>. Agenten kalder det når der diskuteres domæne-specifikke termer. Agenten skal forstå jargonen og dokumentere den <b>(statefull)</b>, så den i fremtiden ikke bliver forviret. Hvis et issue f.eks indeholder ordet "filler" fra eksemplet, så vil skillet undersøge om det er en del af context.md filen og hvad det i så fald er. Hvis det ikke er det, så vil den undersøge / spørge for derefter at putte det i ccontext.md filen. 

[CLICK]
Triage skill. Dette er <b>user-invoked</b> fordi det udelukkende er os der bestemmer om et GitHub issue skal igennem en omskrivning. Det kan være at vi har fået indrapporteret en bug. Brugeren har oprettet et GH-issue, men han har glemt vigtige detaljer som en agent skal bruge, for at kunne arbejde videre med det. Det kunne være at brugeren havde skrevet, "Jeg får ingen alarmer når servoaksen fejler". Men hvad for en alarm vil vi gerne have? hvad skal den sige?. Vi laver derfor triage på den for at få den op på et niveau hvor vi kan uddellegere den til en agent.

[CLICK]
grill-with-docs. Et af de mest populære skills. Bliver ved med at diskutere med brugeren indtil der er en fælles forståelse. Indeholder det termonologi eller særlige designkrav bliver det noteret ned for fremtidige sessioner.

[CLICK]
Hvordan bliver skillet loaded ind og gemmer det information til sig selv i fremtiden.

[CLICK]

transition: Hvorfor skal vi selv lave skills?
-->

---
layout: default
class: testing-slide dark-slide
---

<div class="kicker">TDD + EVALUATION · 03 MIN</div>

# Tests are the<br><span class="accent">sensor system</span>

<div class="baseline-banner" >
  <mdi-radar /> <span>TEST-DRIVEN RULE</span>
  <b>Clear acceptance criteria give agents a fast signal. Establish the regression baseline <strong>before</strong> delegating feature work.</b>
</div>

<div class="test-pyramid">
  <div class="test-level hil" ><span>04</span><b>HIL / PHYSICAL</b><small>where risk + fidelity require it</small></div>
  <div class="test-level arsim" ><span>03</span><b>ARSIM / SMOKE</b><small>controlled application behavior</small></div>
  <div class="test-level integration" ><span>02</span><b>INTEGRATION</b><small>interfaces + module behavior</small></div>
  <div class="test-level unit" ><span>01</span><b>UNIT</b><small>local logic</small></div>
</div>

<div class="two-oracles">
  <div v-click>
    <mdi-check-circle-outline />
    <span>PRODUCT TESTS</span>
    <b>Does machine behavior satisfy the requirement?</b>
  </div>
  <div v-click>
    <mdi-robot-confused-outline />
    <span>AGENT EVALUATIONS</span>
    <b>Did it use tools, obey policy, escalate, and stop?</b>
  </div>
</div>

<div class="slide-id">B3</div>

<!--
Jeg vil ikke sige så meget om tests. Det kommer Mads meget mere ind på om lidt. 

Det er dog vigtigt at sige, at test er uundværlige når man koder med Agenter. AI er ikke deterministikse, så vi har brug for pålidelige gates der kan validere vores software. Tests virker både som feedback til agenten, men ligeså meget som dokumentation til os der skal godkende en ændring.

Det er blevet uendeligt meget nemmere at skrive test i dag, end det var før AI. Men AI agenten kan ikke bare teste sig selv.

[CLICK]

Product tests:
En test af softwaren / maskinen:
Virker tingene rent faktisk som vi gerne vil have det? 

[CLICK]

Agent Evaluering: 
En test af workflowet / systemet:
Gjorde agenten som aftalt?

Vi har brug for begge dele. En agent kan følge processen korrekt, men stadig lave fejl. Omvendt kan ændringerne tilfældigvis virke, selvom agenten brød reglerne undervejs.

transition:

-->

---
layout: default
class: vertical-modules-slide dark-slide
---

<div class="kicker">AGENTIC METHOD · VERTICAL SLICES</div>

# Build features<br><span class="accent">through the stack</span>

<p class="vertical-modules-lead">Humans optimize for focus. Agents can optimize for feedback.</p>

<div class="kanban-compare">
  <section class="kanban-panel horizontal-panel" v-click>
    <div class="kanban-panel-head">
      <div><span>HUMAN DEFAULT</span><b>Discipline lanes</b></div>
      <mdi-view-column-outline />
    </div>
    <p class="kanban-panel-note">Specialists stay focused. The feature waits at the integration boundary.</p>
    <div class="kanban-board category-board">
      <div class="kanban-columns"><span></span><b>BACKLOG</b><b>IN PROGRESS</b><b>PROVEN</b></div>
      <div class="kanban-lanes">
        <div class="kanban-lane category-lane"><span class="kanban-lane-label">HMI</span><div class="kanban-cell"><span class="kanban-card">fault + reset screen</span></div><div class="kanban-cell"><span class="kanban-card muted-card">needs state names</span></div><div class="kanban-cell"></div></div>
        <div class="kanban-lane category-lane"><span class="kanban-lane-label">SAFETY</span><div class="kanban-cell"><span class="kanban-card amber-card">safe stop on fault</span></div><div class="kanban-cell"><span class="kanban-card muted-card">needs reset rule</span></div><div class="kanban-cell"></div></div>
        <div class="kanban-lane category-lane"><span class="kanban-lane-label">CONTROL</span><div class="kanban-cell"><span class="kanban-card">abort + clear states</span></div><div class="kanban-cell"><span class="kanban-card muted-card">needs reject logic</span></div><div class="kanban-cell"></div></div>
        <div class="kanban-lane category-lane"><span class="kanban-lane-label">I/O + HW</span><div class="kanban-cell"><span class="kanban-card">axis error handling</span></div><div class="kanban-cell"><span class="kanban-card muted-card">needs sim rig</span></div><div class="kanban-cell"></div></div>
      </div>
    </div>
    <div class="kanban-result blocked">
      <mdi-clock-alert-outline />
      <div><span>INTEGRATION DAY</span><b>No complete feature to test</b></div>
    </div>
  </section>

  <div class="kanban-contrast" v-click>
    <span>SAME BOARD<br><strong>NEW UNIT</strong></span>
    <mdi-arrow-right />
  </div>

  <section class="kanban-panel vertical-panel" v-click>
    <div class="kanban-panel-head">
      <div><span>AGENT + TDD</span><b>Feature lanes</b></div>
      <mdi-view-column-outline />
    </div>
    <p class="kanban-panel-note">Keep one behavior in context. Cross every boundary, then prove it.</p>
    <div class="kanban-board feature-board">
      <div class="kanban-columns"><span></span><b>BACKLOG</b><b>IN PROGRESS</b><b>PROVEN</b></div>
      <div class="kanban-lanes">
        <div class="kanban-lane feature-lane"><span class="kanban-lane-label">OBSERVE<br>FAULT</span><div class="kanban-cell"><span class="kanban-card red-card">abort is visible</span></div><div class="kanban-cell"><span class="kanban-card">HMI + state + axis</span></div><div class="kanban-cell"><span class="kanban-card done-card">count holds</span></div></div>
        <div class="kanban-lane feature-lane"><span class="kanban-lane-label">CLEAR<br>CONVEYOR</span><div class="kanban-cell"><span class="kanban-card red-card">uncapped stay on</span></div><div class="kanban-cell"><span class="kanban-card">reject logic + safety</span></div><div class="kanban-cell"><span class="kanban-card done-card">conveyor empty</span></div></div>
        <div class="kanban-lane feature-lane"><span class="kanban-lane-label">RESUME<br>BATCH</span><div class="kanban-cell"><span class="kanban-card red-card">restart resets count</span></div><div class="kanban-cell"><span class="kanban-card">reset + sequence</span></div><div class="kanban-cell"><span class="kanban-card done-card">continues from held</span></div></div>
        <div class="kanban-lane feature-lane"><span class="kanban-lane-label">PROVE<br>100 BATCH</span><div class="kanban-cell"><span class="kanban-card red-card">no evidence</span></div><div class="kanban-cell"><span class="kanban-card">sim run + logbook</span></div><div class="kanban-cell"><span class="kanban-card done-card">100 bottles done</span></div></div>
      </div>
    </div>
    <div class="kanban-result ready">
      <mdi-test-tube />
      <div><span>EVERY MOVE HAS A SIGNAL</span><b>A working feature at every step</b></div>
    </div>
  </section>
</div>

<div class="tdd-loop" v-click>
  <div class="tdd-loop-label"><span>THE AGENT'S RHYTHM</span><b>One slice at a time</b></div>
  <div class="tdd-step red"><span>01</span><strong>RED</strong><small>write failing test</small></div>
  <mdi-arrow-right />
  <div class="tdd-step green"><span>02</span><strong>GREEN</strong><small>make the smallest change</small></div>
  <mdi-arrow-right />
  <div class="tdd-step refactor"><span>03</span><strong>REFACTOR</strong><small>review, then repeat</small></div>
</div>

<div class="vertical-modules-takeaway" v-click>
  <span>THINK IN BEHAVIORS, NOT LAYERS</span>
  <strong>One narrow outcome. One fast feedback loop.</strong>
</div>

<div class="slide-id">B4</div>

<!--
[CLICK]
Mennesker organiserer sig ofte i kanban-swimlanes efter fagdisciplin: HMI, safety, control og hardware. <b>horizontal slices</b> Det er en rationel arbejdsform, når fokus er begrænset, og når forskellige personer ejer forskellige fagligheder. Det er en begrænsning vi har som mennesker. En lille kortidshukommelse og vi er dårlige til at multitaske / context switche.
Som mennesker laver vi derfor typisk en disciplin ad gangen. Det er der vi er mest produktive, men det skaber udfordringer ved test. Hvordan tester man HMI uden logik? Der er ingen feedback!

[CLICK]


[CLICK]
En agent har ikke de begrænsninger og den kan bare starte subagenter op til at tage sig af andre ekspertiser, eller for at isolerer og delegerer konteksten fra. Derfor kan den arbejde vertikalt (<b>vertical slices</b>): feature-swimlanes med HMI-state, safety contract, control logic, I/O eller simulation og acceptance test i samme korte loop. Det er en kæmpe fordel ift. test. Hver feature kan testes uafhængigt fordi de indeholder alle ellementerne.

[CLICK]
Matt Pococks TDD-skill beskriver horizontal slicing som anti-patternet: skriv ikke alle tests først og al implementation bagefter. Arbejd i vertical slices: én test, én minimal implementation, gentag. Hver test er en tracer bullet, der bruger feedback fra den forrige cyklus. Red før green; refactor hører til reviewfasen.

Kilde: https://github.com/mattpocock/skills/blob/main/skills/engineering/tdd/SKILL.md
-->

---
layout: default
class: feature-recap-slide dark-slide
---

<div class="kicker">BACK TO THE MACHINE · 01 MIN</div>

# One feature to build.<br><span class="accent">Now we have all the pieces.</span>

<div class="feature-recap-layout">
  <div class="feature-recap-machine">
    <BottleConveyor state="fault" :count="42" compact />
  </div>

  <div class="feature-recap-story">
    <div class="feature-recap-sequence" aria-label="Feature outcome sequence">
      <div><span>01</span><b>FAULT</b></div><i></i>
      <div><span>02</span><b>STOP</b></div><i></i>
      <div><span>03</span><b>REJECT</b></div><i></i>
      <div><span>04</span><b>RETAIN</b></div><i></i>
      <div><span>05</span><b>RESUME</b></div><i></i>
      <div><span>06</span><b>PROVE</b></div>
    </div>
    <div class="feature-recap-capabilities" v-click>
      <span>KNOWLEDGE</span><i>+</i><span>TOOLS</span><i>+</i><span>GUARDRAILS</span><i>+</i><span>TESTS</span><i>+</i><span>GATES</span>
    </div>
    <div class="feature-recap-question" v-click>
      <span>NOW ASSEMBLE THE SYSTEM</span>
      <strong>Which workflows turn these pieces into an accountable engineering change?</strong>
    </div>
  </div>
</div>

<div class="slide-id">B5</div>

<!--
Det er den samme maskinopgave, vi startede workshoppen med: fejl, kontrolleret stop, reject af ikke-cappede flasker, fastholdt tæller, genstart af batchen og evidens for det færdige resultat.

Nu har vi byggestenene: domæneviden, tools til at handle og observere, guardrails, tests og deterministiske gates.


Transition: Lad os samle byggestenene i de tre workflows, der gør ændringen afgrænset og verificerbar.
-->

---
layout: default
class: why-devops-slide dark-slide
---

<div class="kicker">WORKSHOP 02 · WHY DEVOPS?</div>

# Why <span class="accent">DevOps?</span>

<div class="why-devops-flow" aria-label="Agentic Engineering connected to DevOps">
  <section class="why-devops-panel agentic">
    <div class="why-devops-panel-label">01 · ACCELERATE CREATION</div>
    <div class="why-devops-panel-title"><mdi-robot-outline /><b>AGENTS</b></div>
    <ul>
      <li>Generates code faster</li>
      <li>Makes automated tests easier to create</li>
      <li>Turns ideas into prototypes quickly</li>
    </ul>
  </section>

  <div class="why-devops-bridge" aria-label="Needs guardrails">
    <span class="why-devops-bridge-line"></span>
    <div class="why-devops-bridge-core"><mdi-shield-check-outline /><b>NEEDS<br>GUARDRAILS</b></div>
    <span class="why-devops-bridge-line"></span>
  </div>

  <section class="why-devops-panel devops">
    <div class="why-devops-panel-label">02 · DELIVER RELIABLY</div>
    <div class="why-devops-panel-title"><mdi-source-branch /><b>DEVOPS</b></div>
    <div class="why-devops-practices">
      <div><mdi-hammer-wrench /><span>AUTOMATED BUILD + TEST</span></div>
      <div><mdi-shield-check-outline /><span>QUALITY CHECKS</span></div>
      <div><mdi-source-branch /><span>CONTROLLED DEPLOYMENT</span></div>
      <div><mdi-chart-timeline-variant-shimmer /><span>CONTINUOUS FEEDBACK</span></div>
    </div>
  </section>
</div>

<br />
<br />
<br />
<br />

<div class="why-devops-takeaway">
  <strong>AI helps us create software faster. DevOps helps us deliver it safely.</strong>
</div>

<div class="slide-id">B6</div>

<!--
Lars har været inde på dette i starten, men for at gentage kort:

Agentic Engineering gør at vi kan generere kode hurtigt, skrive automatiske tests hurtigt, lave en idé til en prototype på rekordtid.
... Men agenten har brug for "Guardrails" og det er her DevOps kommre ind i billedet med build,test, kontroleret deployment, kvalitetstjek.

AI hjælper os med at lave software hurtigere. DevOps hjælper os med at levere det på en kontrolleret måde.

-->

---
layout: default
class: why-devops-matters-slide dark-slide
---

<div class="status-badge general">GENERAL PRINCIPLE</div>
<div class="kicker">WORKSHOP 02 · THE CASE FOR DEVOPS</div>

# Why Testing<br><span class="accent">Becomes Affordable</span>

<div class="why-devops-matters-grid" aria-label="Why DevOps matters more as software creation accelerates">
  <section class="why-devops-matters-panel historical" aria-label="Historically">
    <div class="why-devops-matters-head">
      <div><span>01</span><b>HISTORICALLY</b></div>
      <mdi-account-hard-hat-outline />
    </div>
    <div class="why-devops-matters-items">
      <div class="why-devops-matters-item"><mdi-file-edit-outline /><b>Engineer writes code</b></div>
      <div class="why-devops-matters-item"><mdi-test-tube /><b>Engineer writes tests</b></div>
      <div class="why-devops-matters-item"><mdi-clock-alert-outline /><b>Testing feels expensive</b></div>
    </div>
  </section>

  <section class="why-devops-matters-panel agentic" aria-label="Agentic Engineering">
    <div class="why-devops-matters-head">
      <div><span>02</span><b>AGENTIC ENGINEERING</b></div>
      <mdi-robot-outline />
    </div>
    <div class="why-devops-matters-items">
      <div class="why-devops-matters-item"><mdi-robot-outline /><b>Agent helps create code</b></div>
      <div class="why-devops-matters-item"><mdi-robot-outline /><b>Agent helps create tests</b></div>
      <div class="why-devops-matters-item"><mdi-shield-check-outline /><b>Testing becomes easier to justify</b></div>
    </div>
  </section>
</div>

<div class="slide-id">B7</div>

<!--
Økonomien ved at skrive tests har også ændret sig med Agentic Engineering. 

Historisk set har automatiseret test været svært at retfærdiggøre i mange automationsprojekter.

Det er ikke fordi ingen kan lide tests. Problemet er, at tests også skal udvikles, vedligeholdes og opdateres. For mindre projekter har indsatsen ofte virket større end gevinsten.

Men Agentic Engineering ændrer lidt på den ligning.

Hvis tiden til at producere software falder markant, så falder omkostningen til at producere tests også. AI kan hjælpe os med både at implementere funktionalitet og oprette de test cases, der skal verificere funktionaliteten.

Samtidig ser vi ofte, at moderne agent workflows selv genererer og kører tests som en del af deres arbejdsproces. Verifikation bliver derfor en langt mere naturlig del af udviklingsflowet.

Af den grund er det blevet mere rentabelt at skrive tests og nemmere at retfærdiggøre i et OT projekt.
-->

---
layout: default
class: devops-tooling dark-slide
---

<div class="kicker">WORKSHOP 02 · DEVOPS</div>

<div class="delivery-heading">
  <div>
    <h1>Continuous<br><span class="accent">Integration</span></h1>
    <p>Every change is built and checked while it is still small.</p>
  </div>
  <div class="delivery-definition-mark"><span>CI</span><small>FAST FEEDBACK<br>BEFORE RELEASE</small></div>
</div>

<div class="delivery-flow ci-flow" aria-label="Continuous Integration stages">
  <section class="delivery-flow-stage is-code" aria-label="Code">
    <span class="delivery-flow-number">01</span>
    <mdi-source-commit />
    <b>CODE</b>
    <small>change is versioned</small>
  </section>
  <div class="delivery-flow-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <section class="delivery-flow-stage is-ci" aria-label="Build">
    <span class="delivery-flow-number">02</span>
    <mdi-hammer-wrench />
    <b>BUILD</b>
    <small>repeatable output</small>
  </section>
  <div class="delivery-flow-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <section class="delivery-flow-stage is-ci" aria-label="Test">
    <span class="delivery-flow-number">03</span>
    <mdi-test-tube />
    <b>TEST</b>
    <small>expected behavior</small>
  </section>
  <div class="delivery-flow-arrow" aria-hidden="true"><mdi-arrow-right /></div>
  <section class="delivery-flow-stage is-verify" aria-label="Verify">
    <span class="delivery-flow-number">04</span>
    <mdi-shield-check-outline />
    <b>VERIFY</b>
    <small>evidence recorded</small>
  </section>
</div>

<div class="delivery-footer">
  <div class="delivery-footer-label"><mdi-check-circle-outline /><span>CI QUESTION</span></div>
  <strong>Does this change still behave as expected?</strong>
  <small>Fast feedback keeps the change easy to understand and easy to fix.</small>
</div>

<div class="slide-id">B8</div>

<!--
På den forrige slide talte vi om at økonomien ved test og verifikation har ændret sig.

Hvis vi kan producere flere softwareændringer, så bliver vi også nødt til at verificere flere softwareændringer.
Det er præcis det problem Continuous Integration forsøger at løse.

Når en ændring bliver lavet, stopper arbejdet ikke ved at koden er skrevet.
Ændringen skal kunne bygges.
Den skal kunne testes.
Og den skal kunne verificeres.

Det vigtige er ikke at alle ændringer er perfekte.
Det vigtige er at vi får feedback mens ændringen stadig er lille.
Hvis noget går galt efter 5 minutters arbejde, er det nemt at forstå og rette.
Hvis noget går galt efter 3 ugers udvikling, er det ofte langt dyrere at finde årsagen.

Continuous Integration handler derfor om at flytte feedback så tæt på ændringen som muligt.

Hvis en agent producerer 20 ændringer på en dag, vil I så manuelt gennemgå dem alle sammen?
Sandsynligvis ikke.
Derfor bliver automatiseret verifikation så vigtig.

CI skalerer feedback på samme måde som Agentic Engineering skalerer softwareudvikling.
-->

---
layout: default
class: navigator-slide dark-slide
---

<div class="status-badge general">INTERACTIVE</div>
<div class="kicker">AGENT WORKFLOWS · SKILL NAVIGATOR</div>

# One map: <span class="accent">idea → merged PR</span>

<SkillNavigator />

<div class="slide-id">B9</div>

<!--
Det her er det samme flow som vi har set fra flere vinkler: main flow og de tre workflows. Nu samlet på ét kort. Til venstre: træet fra idé til merged PR. Til højre: hvad det valgte skridt giver mig. Hver node er en skill eller en menneskelig gate, og hver rombe er en beslutning med forskellige skills bag hver gren.

Strategien hviler på tre søjler. Dem tager vi først.

[click]
<b>Shift left.</b> Aksen helt til venstre er cost of change: fra krav og design ned til FAT, SAT og idriftsættelse. Et spørgsmål i planlægningen koster et minut. Den samme misforståelse ved idriftsættelse koster et besøg hos kunden. Hvert flueben på aksen er et sted, hvor vi validerer: grill, prototype, acceptkriterier, ticket-review, rød test, review og evidens. Læg mærke til, at de fleste sidder før første linje kode. Før fandt vi fejlene ved commissioning – det røde kryds.

[click]
<b>Vertikale slices.</b> En horisontal plan laver al PLC-logikken først, så HMI'en, og møder hardwaren til FAT – intet kører før til sidst. En vertikal ticket er en tracer bullet gennem HMI, PLC, I/O og motion, hardware og test. Hardware er simuleret i ARsim først og rigtig til FAT. Hver ticket giver feedback fra dag ét og kan løses inden for én smart zone.

[click]
<b>Smart zone.</b> Måleren til højre er context window for det skridt, vi står på. Tidligt i en session er agenten skarp – efterhånden bliver den sjusket, glemmer instrukser og hallucinerer. Det starter typisk ved 125-150K tokens, længe før vinduet er fuldt. Derfor: planlæg i ét vindue, cirka halvt fyldt, og giv hver ticket et frisk vindue.

[click]
Lad os gå træet igennem med vores feature: <b>IDEA</b>. "Maskinen skal kunne recover efter en aksefejl og fortsætte batchen." Intention, ikke løsning.

[click]
<b>/grill-with-docs</b>. Agenten interviewer mig: Skal tælleren holdes eller nulstilles? Hvad med fyldte, ikke-cappede flasker? Hvem må kvittere? Svarene ender i GLOSSARY og en ADR. Her ligger også vores guardrails: safety stop er ikke det samme som fault stop.

[click]
Første beslutning: <b>Settled on paper?</b> Kan vi blive enige i ord? Ja her. Hvis ikke – f.eks. hvis vi skal se en state machine eller en HMI – så laver vi en throwaway /prototype i en separat session og /handoff'er svaret tilbage. (Klik NO for at vise det.)

[click]
<b>Multi-session?</b> Er det større end én session? Ja – det rører PLC, HMI og tests. Vælger man NO på et stort job, kører man videre i samme vindue – se måleren løbe ind i dumb zone. (Klik NO for at vise det.)

[click]
<b>/to-spec</b>. Planen lander i issue trackeren med acceptkriterier: tælleren holdes, og batchen på 100 flasker gøres færdig. Det er shift left: valideringen er skrevet ind før koden.

[click]
<b>/to-tickets</b>. Tre vertikale tickets: stop og vis fejlen, reject uncapped bottles, resume samme batch. Hver går gennem alle lag – også hardware.

[click]
<b>Review tickets</b> – første menneskelige gate. Overlevede intentionen opdelingen? Er de ukendte afklaret? Det er billigt at rette her.

[click]
<b>Drive it yourself?</b> Vil jeg styre hver ticket, kører jeg /implement med /clear imellem. Her stoler vi på ticketsene, så nej: lad agenten orkestrere.

[click]
<b>/implement-spec</b>. Ticketsene som task graph. En implementer-subagent pr. klar ticket i sit eget worktree, med vores tekniske skills: as cli, AS-Help MCP, ARsim. Alt lander på én integration branch.

[click]
<b>/tdd</b>. Rød test først: "resume fortsætter fra den holdte tæller". Den fejler – tælleren blev nulstillet. Så grøn. Build og tests er deterministiske gates. Fejler noget uventet, går vi via /diagnosing-bugs.

[click]
<b>/code-review</b>. To friske reviewere: følger det vores standarder – naming, arkitektur, safety – og gør det det, spec'en bad om? De ser kun koden, ikke historikken – smart zone igen.

[click]
<b>/pr</b>. Agenten markerer PR'en klar: før/efter-evidens og merge danger. Two-way door, blast radius: recovery-sekvensen.

[click]
<b>Check evidence</b>. Jeg læser PR'en: beviser testene intentionen, eller er de bare grønne? Vil jeg se det køre, kan jeg tage omvejen forbi maskinen eller simuleringen.

[click]
<b>Merge?</b> Kun et menneske kan merge. En one-way door – safety, opskrifter, retained data – får et ekstra kig. Findings sendes tilbage til BUILD.

[click]
<b>/retro</b>. Agenten læser sessionen: mekaniske fejl bliver til checks, vurderinger bliver til standarder. Loopet går tilbage til toppen – næste kørsel starter i et bedre miljø.

Under det hele: /domain-modeling holder sproget skarpt, og /codebase-design holder modulerne dybe.

Hvis der er spørgsmål: klik på en vilkårlig node eller beslutning. Vælger man en anden gren, følger fjernbetjeningen den nye vej. RESET sender os tilbage til standardvejen.

Overgang: det samme træ – nu i en enklere version på næste slide. For hvert skridt kan I se, hvilke søjler det hører til, og hvilke af de otte problemer det løser.
-->

---
layout: default
class: navigator-slide tree-slide dark-slide
---

<div class="status-badge general">INTERACTIVE</div>
<div class="kicker">AGENT WORKFLOWS · DECISION TREE</div>

# Decision tree: <span class="accent">idea → merged PR</span>

<SkillTree />

<div class="slide-id">B10</div>

<!--
Her er hele workflowet som ét beslutningstræ, læst fra venstre mod højre. Øverste bane er PLAN med mennesket i loopet. Nederste bane er BUILD, hvor agenten arbejder alene (AFK), og derefter EVALUATE, hvor mennesket er tilbage. Lilla bokse er skills, som agenten kører. Gule beslutninger ejer jeg, og deres udgange (YES →, NO ↓) viser grenene – sidegrenene hænger under. Grønne bokse er gates, som jeg tjekker.

Den lille bjælke i bunden af hver boks og procenttallet viser, hvor fyldt agentens context window er. Bjælken nederst viser det aktuelle skridt mod 125K-grænsen. Læg mærke til savtakken: planen fylder op til ca. halvdelen, og hver ticket starter forfra.

På skærmen står kun én linje pr. skridt – detaljerne fortæller jeg. Klikker man på en boks, åbner en popup med alt: hvad du får, problemet, princippet, guardrails og eksemplet – og nederst hvilke søjler skridtet hører til, og hvilke af de otte problemer (P1-P8) det løser. Linjen i bunden viser de samme P-numre for det aktuelle skridt. Escape eller klik udenfor lukker den. Eksemplet hele vejen: flaskemaskinen skal recover efter en aksefejl og fortsætte batchen.

[click]
<b>IDEA.</b> Beskriv behovet som intention og ønsket resultat – ikke løsningen. Prompt: "Maskinen skal kunne recover efter en aksefejl og fortsætte batchen, når fejlen er kvitteret." Det ved vi ikke endnu: hvilken state, hvilke flasker, hvem kvitterer, og hvad sker der med tælleren? Det løser: agenten bygger den løsning, du antog – ikke den, du har brug for. Princip: start fra intentionen (Pragmatic Programmer).

[click]
<b>/grill-with-docs.</b> Agenten interviewer mig gren for gren, indtil alle beslutninger er truffet og skrevet ned.
- Hold eller nulstil tælleren efter en fejl? Hold – ADR-0003.
- Fyldte, ikke-cappede flasker? Reject.
- Hvem må kvittere? Operatøren.
- GLOSSARY: fault stop ≠ safety stop ≠ operator stop.

Giver: fælles forståelse plus GLOSSARY.md og ADR'er via /domain-modeling. Løser: vi byggede det forkerte – misalignment er den hyppigste fejl. Princip: ingen ved præcis, hvad de vil have. Guardrails: arkitektur (svære beslutninger som ADR), naming (termer i glossary) og safety (safety stop vs. fault stop afklaret fra start).

[click]
<b>Settled on paper?</b> Kan alle åbne spørgsmål besvares ved at snakke, eller skal jeg se noget køre?
- JA: vi fortsætter planlægningen i samme vindue.
- NEJ: /prototype i en separat session – throwaway-kode, der besvarer ét spørgsmål – og /handoff svaret tilbage.

Eksempel: "Kan vi reject'e uncapped flasker uden at pause filleren?" En prototype i ARsim viser: nej, filleren skal pause → ADR-0004, og prototypen slettes. Guardrail: HMI – operatørskærme prøves, før de specificeres.

[click]
<b>Multi-session?</b> Passer arbejdet i én smart zone? Her nej – det rører PLC, HMI og tests, så vi går videre med /to-spec og /to-tickets. På et lille job, fx en alarmtekst, vælger man NO og kører /implement direkte i samme vindue uden ceremoni. Tager man den vej på et stort job, ser man måleren ryge over 125K, og review'et kører i dumb zone. (Åbn popup'en og vælg NO for at vise det.)

[click]
<b>/to-spec.</b> Den fælles forståelse bliver til en spec i issue trackeren. Issue #42:
- Intention: recover fra en aksefejl uden at miste batchen.
- Flow: stop, reject alle uncapped, resume.
- Accept: tælleren holdes, og batchen på 100 gøres færdig.
- Moduler: Main (PackML), EM_Filler, EM_Capper og EM_Conveyor.

Løser: planen forsvinder i et chatvindue. Princip: acceptkriterier før kode – shift left. Guardrail: arkitektur – moduler og interfaces navngives fra start.

[click]
<b>/to-tickets.</b> Spec'en skæres i vertikale slices: hver ticket går gennem alle lag og kan bevises alene. Blocking edges danner en task graph. T-01: stop og vis fejlen. T-02: reject uncapped. T-03: resume samme batch, blokeret af T-01 og T-02. Løser: horisontale lag, hvor intet kører før til sidst. Princip: tracer bullets. Guardrails: slices følger modulgrænser, og hver slice har sin egen test. Planvinduet ender omkring 52 % – halvt fyldt.

[click]
<b>Review tickets</b> – første menneskelige gate. Før der findes kode: Er intentionen intakt? Er de ukendte afklaret? Er slices virkelig vertikale? Evidens: spec, tickets og afhængigheder. Afviser jeg, går vi tilbage til /grill-with-docs eller retter ticketsene. T-01 og T-02 er klar, T-03 er blokeret. Det er her, det er billigst at rette.

[click]
<b>Drive it yourself?</b> Vil jeg styre hver ticket selv, eller er de klare nok til, at en orchestrator kan køre dem med subagenter?
- JA: /implement + /clear – én ticket pr. frisk session, og jeg reviewer imellem. Godt ved et nyt domæne, lav tillid, eller hvis jeg vil lære undervejs.
- NEJ: /implement-spec – task graph, parallelle subagenter og én integration branch.

Her stoler vi på ticketsene.

[click]
<b>/implement-spec.</b> Orchestratoren læser ticketsene som en task graph og starter en implementer-subagent pr. ublokeret ticket i sit eget worktree. Grønne tickets merges ind på én integration branch. Subagenterne bruger vores tekniske skills: AS-Help MCP til PLC-vejledning, as CLI til build og simulering i ARsim, web research til mønstre og en HMI-agent til feedback på mappView. T-01 og T-02 kører parallelt, T-03 venter. Løser: mig som flaskehals. Princip: én opgave pr. session.

[click]
<b>/tdd.</b> Hver slice bygges test-first ved de seams, vi aftalte i planen. Testen for T-03:
- Given: tæller = 37, aksefejl ved flaske 38.
- When: fejlen kvitteres, og operatøren trykker resume.
- Then: batchen ender på 100, rejects = 1.
- Rød: forventet 100, fik 63 – tælleren blev nulstillet.
- Grøn: 3/3 tests i ARsim.

Build og tests blokerer deterministisk. Fejler noget uventet, går vi via /diagnosing-bugs: reproducér, minimér og fix kun bag en fejlende test. Princip: feedback rate er din speed limit (Kent Beck). Guardrails: fejlende test først, og HMI testes med Playwright. Frisk implementer-vindue: ca. 34 %.

[click]
<b>/code-review.</b> To uafhængige reviewer-subagenter læser diff'en: følger den vores standarder, og gør den det, spec'en bad om?
- Standards: naming og modulgrænser er ok, men der er en direkte skrivning til gProductionCount.
- Spec: alle tre adfærd er ok.
- Fix: ét finding → frisk implementer → tests igen.

Løser: drift fra vores regler og fra intentionen. Princip: four-eyes. Guardrails: arkitektur, naming, TDD og safety – den flagger ændringer nær safety-kode. CI med lint og arkitekturchecks blokerer. Reviewerne ser kun koden, ikke historikken – smart zone igen.

[click]
<b>/pr.</b> Agenten markerer PR'en klar med ændringen, før/efter-evidens og merge danger. PR #43:
- Ændring: fault → stop → reject uncapped → resume.
- Før: AXIS_FAULT_RECOVERY fejler.
- Efter: 3/3 tests og en ARsim-optagelse vedhæftet.
- Dør: two-way, blast radius er recovery-sekvensen.

Løser: at jeg ikke kan vurdere risikoen. Princip: one-way vs. two-way doors. Guardrail: en safety-relateret ændring er altid en one-way door.

[click]
<b>Check evidence.</b> Jeg læser PR'en: beviser evidensen intentionen og acceptkriterierne – eller er testene bare grønne?
- Accept 1: tælleren holdes → testen resume_continues_from_held_count.
- Accept 2: uncapped rejected → test.
- Accept 3: batchen ender på 100 → ARsim-optagelse.
- Hul: power cycle under fejlen er ikke testet endnu.

Vil jeg se det køre, vælger jeg SHOW ME og inspicerer maskinen eller simuleringen. På testriggen opdager vi fx, at resume-knappen bør være disabled, indtil homing er færdig.

[click]
<b>Merge?</b> Kun et menneske kan merge. En two-way door med lille blast radius kan gå hurtigt. One-way doors – safety, opskrifter, retained data – får et ekstra kig. Branch protection kræver menneskelig godkendelse. FINDINGS sender det tilbage til BUILD med en frisk implementer. (Åbn popup'en og vælg FINDINGS for at vise loopet.)

[click]
<b>/retro.</b> Agenten læser sessionen og forbedrer miljøet: mekaniske fejl bliver til deterministiske checks, vurderinger bliver til kodestandarder, og langsomme søgninger bliver til navigationspointere.
- Check: lint-regel mod direkte writes til gProductionCount.
- Standard: fejlhåndtering skal bevare tællere.
- Navigation: AGENTS.md peger på docs/adr/.
- Information: ARsim-logs sendes til agenten.

Princip: Kaizen. Loopet går tilbage til toppen – næste kørsel starter i et bedre miljø.

Under det hele kører to skills: /domain-modeling holder GLOSSARY og ADR'er opdateret (batch, reject, fault stop, resume), og /codebase-design holder modulerne dybe – fx EM_Capper med Start, Stop og Recover og seams, hvor testene kobler på.

Spørgsmål: klik på en vilkårlig boks for detaljerne. Vælger man en anden gren i popup'en, følger fjernbetjeningen den nye vej. RESET sender os tilbage.

transition: Skills og guardrails styrer agenten – men hvad afgør, om resultatet må gå videre?
-->

---
layout: default
class: enforcement-slide
---

<div class="kicker">TRUST · 03 MIN</div>

# Steering guides.<br><span class="accent">Gates decide.</span>

<div class="control-compare">
  <div class="steering-side" v-click>
    <div class="control-head"><mdi-sign-direction /><span>STEERING / GUARDRAILS</span></div>
    <div class="control-signal probability"><i></i><i></i><i></i><i></i><i></i></div>
    <ul>
      <li>Instructions + examples</li>
      <li>Plans + retrieved context</li>
      <li>Influences the next action</li>
      <li>Can drift in noisy context</li>
    </ul>
    <small>PROBABILISTIC GUIDANCE</small>
  </div>
  <div class="enforcement-side" v-click>
    <div class="control-head"><mdi-shield-lock-outline /><span>DETERMINISTIC ENFORCEMENT</span></div>
    <div class="control-signal gate"><span>INPUT</span><i></i><b>PASS / BLOCK</b></div>
    <ul>
      <li>Compiler + schemas / types</li>
      <li>Tests + policy checks</li>
      <li>Permissions + CI gates</li>
      <li>Returns an enforceable verdict</li>
    </ul>
    <small>REPRODUCIBLE ENCODED CRITERION</small>
  </div>
</div>

<div class="control-bottom" v-click>
  <div><span>USE STEERING</span><b>to guide the trajectory</b></div>
  <mdi-arrow-right />
  <div><span>USE GATES</span><b>to decide whether output may proceed</b></div>
</div>

<div class="final-formula" v-click>
  <span>CONTEXT</span><i>+</i><span>ACTION</span><i>+</i><span>EVIDENCE</span><i>+</i><span>ACCOUNTABILITY</span><b>= AGENTIC ENGINEERING</b>
</div>

<div class="slide-id">B11</div>

<!--
Jeg tror alle har forstået at guardrails styrer og guider workflowet, mens tests er deterministiske fixpunkter (gates) der holder agenten igang indtil de er opfyldt.

Instructions og guardrails styrer en probabilistisk model. De er vigtige, men de er adfærdsvejledning - ikke enforcement.

Deterministiske tools kører uafhængigt af agentens opmærksomhed: compiler, schemas, permissions, architecture checks og blocking tests. Det betyder ikke, at checket er komplet eller at testen nødvendigvis er rigtig. Mennesker skal stadig reviewe test-oraklet.

Pull requesten samler requirement, diff, testresultater, assumptions, unresolved risk og reproduktionskommandoer. Build, static checks og behavior tests blokerer. En kompetent person accepterer de strategiske valg og release.

Tests er agentens sensorsystem - Mads går i dybden efter pausen. Husk to typer: <b>produkt-tests</b> (virker maskinen som krævet?) og <b>agent-evaluering</b> (fulgte agenten workflowet, brugte den de rigtige tools, stoppede den ved usikkerhed?). Vi har brug for begge.

Transition: Tilbage til vores feature request - lad os samle byggestenene i tre workflows, der gør ændringen afgrænset og verificerbar.
-->

---
layout: default
class: planning-slide dark-slide
---

<div class="kicker">WORKFLOWS · 04 MIN</div>

# Three workflows<br><span class="accent">everyone needs</span>

<AgentWorkflow />

<div class="slide-id">B12</div>

<!--
"Recover efter en aksefejl" lyder som en opgave, men det er ikke en specifikation. Agenten kan researche eksisterende kode og søge viden. Men intention og trade-offs skal tilbage til os så vi kan tage stilling.

Her er et eksempel på hvordan et fuldt workflow kunne se ud der leder direkte til det Mads vil fortælle om efter pausen:

Den første workflow handler om at få den rigtige opgave beskrevet. 

Den anden kan være fuldt ud aftomatisk, når den er afgrænset, isoleret og har vundet vores tillid. Rækkefølgen følger Matt Pococks /implement-spec: hver ticket bygges test-first med /tdd i sit eget worktree, merges ind på én integration branch, og først når alt er grønt, kører én /code-review på hele branchen – standarder og spec. Test før review: den dyre reviewer skal ikke bruge tokens på kode, der ikke virker. Til sidst markerer agenten PR'en klar med /pr: evidens før/efter og merge danger – one-way eller two-way door.

Den sidste handler om validering og optimering af systemet. PR'en er evidenspakken: vi tjekker at testene faktisk beviser intentionen, ser evt. på maskinen, og tager den ansvarlige beslutning om at merge. Bagefter kører /retro: fejl agenten lavede bliver til deterministiske checks (lint, CI), vurderinger bliver til coding standards til revieweren. Det er "agent evaluation" – næste kørsel bliver bedre.

Og dermed er vi tilbage ved spørgsmålet fra starten: Agenten implementerer – men specifikationen, testene og godkendelsen bliver hos os. De otte problemer forsvinder ikke, men hvert af dem har nu et fast sted i workflowet.

-->
