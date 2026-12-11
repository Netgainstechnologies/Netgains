import './Microsoft365OutageEmailContinuity.css';

const articleMarkup = `<section class="hero">
  <div class="wrap hero-grid">
    <div>
      <span class="pill"><span class="dot" aria-hidden="true"></span>The 12–13 November outage</span>
      <p class="hero-sub">Microsoft 365 is the best productivity suite there is. Keep using it. As a precaution, keep a Live Archive of it on NetGains Trove.M365.</p>

      <div class="answer">
        <span class="lbl">The short answer</span>
        A company keeps email working during a Microsoft 365 outage by holding a live copy of its mailboxes outside Microsoft. <b><a href="/service/trove-m365/">NetGains Trove.M365 Live Archive</a></b> is a Live Archive of Microsoft 365 mail, Teams chat and OneDrive files, held in India on NetGains FlexCloud. Every user opens the archive as a mailbox in Webmail or Outlook, with every folder where they left it and nothing to restore. Users read, reply and send from their normal address. New inbound mail can be delivered to Trove.M365 as well, either through SPAMFence or by switching the domain's MX records.
      </div>

      <div class="cta-row">
        <a class="btn" href="mailto:sales@netgainstechnologies.com">
          Book an outage drill
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </a>
        <a class="btn btn-ghost" href="#works">See how it works</a>
      </div>

      <ul class="trust">
        <li>Business email since 2003</li>
        <li>Held in India on FlexCloud</li>
        <li>Microsoft partner</li>
      </ul>
    </div>

    <div>
      <div class="status">
        <div class="status-top">
          <span class="t">Outage record</span>
          <span class="d">12–13 Nov 2026</span>
        </div>
        <div class="status-body">
          <div class="big-num">
            <span class="v">23:50</span>
            <span class="u">hours degraded<br>worldwide</span>
          </div>
          <div class="lane down">
            <span class="ic" aria-hidden="true">✕</span>
            <div>
              <b>Microsoft 365</b>
              <p>Outlook, Teams and OneDrive stop responding for most of a day.</p>
              <span class="state">Degraded</span>
            </div>
          </div>
          <div class="lane up">
            <span class="ic" aria-hidden="true">✓</span>
            <div>
              <b>Trove.M365</b>
              <p>Live archive open in Webmail or Outlook. Read, reply, send.</p>
              <span class="state"><i aria-hidden="true"></i>Delivering</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="band" id="record">
  <div class="wrap">
    <div class="band-head">
      <p class="eyebrow"><span class="n">01</span>The record</p>
      <h2>What happened on 12–13 November 2026</h2>
      <p class="lede">Microsoft 365 was degraded worldwide for 23 hours 50 minutes, and no customer could have prevented it. The figures below are from Microsoft's final incident report, as summarised in the 365 Fanatic final report.</p>
    </div>

    <div class="tl">
      <div class="tl-bar">
        <span class="mk" data-l="21:50 · 12 Nov"></span>
        <span class="mk apac" data-l="16:30 · APAC recovery"></span>
        <span class="mk end" data-l="21:40 · 13 Nov"></span>
        <span class="span">23 h 50 min worldwide</span>
      </div>
      <div class="tl-legend">
        <span><i style="background:#efc2bd"></i>Degraded</span>
        <span><i style="background:#bfe8d0"></i>Recovering</span>
        <span>Times in IST</span>
      </div>
    </div>

    <div class="card">
      <dl class="record">
        <div><dt>Impact window (UTC)</dt><dd><span class="ts">16:20 on 12 November → 16:10 on 13 November</span></dd></div>
        <div><dt>Impact window (IST)</dt><dd><span class="ts">21:50 on 12 November → 21:40 on 13 November</span></dd></div>
        <div><dt>Asia Pacific recovery</dt><dd><span class="ts">Around 11:00 UTC (16:30 IST) on 13 November</span></dd></div>
        <div><dt>Hardest hit</dt><dd>Exchange Online: Outlook, Outlook on the web, Outlook mobile, ActiveSync and the APIs</dd></div>
        <div><dt>Also affected</dt><dd>Teams, SharePoint Online, OneDrive, Microsoft 365 Copilot, Defender, Purview, Intune and others</dd></div>
        <div><dt>Cause</dt><dd>A latent defect in an update to Microsoft's networking gateway servers, which stopped responding under load</dd></div>
        <div><dt>Mail lost</dt><dd>None, according to Microsoft; queued messages were delivered after recovery</dd></div>
        <div><dt>Incident IDs</dt><dd><span class="id">MO1550821</span> <span class="id">EX1550543</span></dd></div>
      </dl>
    </div>

    <p class="pull">No mail was lost, but nobody could read, search or answer it for most of a day. That is an access problem — and a backup does not solve an access problem.</p>
  </div>
</section>

<section class="band alt" id="difference">
  <div class="wrap">
    <div class="band-head">
      <p class="eyebrow"><span class="n">02</span>Backup, archive, continuity</p>
      <h2>What each one gives you during an outage</h2>
      <p class="lede">Only a live copy on an independent mail platform gives users their full mailbox, new mail and files while Microsoft 365 is down. The table describes how each approach typically behaves.</p>
    </div>

    <div class="matrix-wrap">
      <table class="matrix">
        <caption class="muted-note" style="text-align:left;padding:14px 16px 0">Typical behaviour during an outage</caption>
        <thead>
          <tr>
            <th scope="col">Approach</th>
            <th scope="col">Read existing mail</th>
            <th scope="col">Receive new mail</th>
            <th scope="col">Send mail</th>
            <th scope="col">OneDrive files and Teams chat</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Outlook cached mode <small>Desktop client cache</small></th>
            <td>Yes, on that one device</td>
            <td class="no">No</td>
            <td class="no">No, messages wait in the outbox</td>
            <td class="no">No</td>
          </tr>
          <tr>
            <th scope="row">Backup of Microsoft 365 <small>Point-in-time copy</small></th>
            <td>Only after a restore</td>
            <td class="no">No</td>
            <td class="no">No</td>
            <td>Only after a restore</td>
          </tr>
          <tr>
            <th scope="row">Continuity gateway in front of Microsoft 365 <small>Mail-flow failover</small></th>
            <td>Usually recent mail only</td>
            <td class="yes">Yes</td>
            <td class="yes">Yes</td>
            <td class="no">No</td>
          </tr>
          <tr>
            <th scope="row">Standby mailboxes on a second provider <small>Synced secondary tenant</small></th>
            <td>Only if kept in sync</td>
            <td class="yes">Yes</td>
            <td class="yes">Yes</td>
            <td class="no">No</td>
          </tr>
          <tr class="hl">
            <th scope="row">Trove.M365 Live Archive <small>The live copy</small></th>
            <td class="yes">Yes, the full archive, in webmail or over IMAP</td>
            <td class="yes">Yes, on the built-in mail server</td>
            <td class="yes">Yes, on the built-in mail server</td>
            <td class="yes">Yes, archived in real time</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p class="pull">A backup protects against data loss. An archive protects the record for compliance. Continuity protects the working day. <em>Trove.M365 does the second and the third from the same live copy.</em></p>
  </div>
</section>

<section class="band" id="works">
  <div class="wrap">
    <div class="split">
      <div class="sticky">
        <p class="eyebrow"><span class="n">03</span>How it works</p>
        <h2>How Trove.M365 works during an outage</h2>
        <p class="lede">Trove.M365 is already holding a current copy of every mailbox when the outage starts, so there is nothing to restore and nothing to switch on for read access.</p>
        <p style="margin-top:22px"><a class="btn btn-ghost" href="mailto:sales@netgainstechnologies.com">Test it on your tenant</a></p>
      </div>

      <ol class="steps">
        <li>
          <span class="num" aria-hidden="true">01</span>
          <p><span class="lead-in">Set it up before the next outage.</span> Each user gets an archive login and signs in with their work e-mail. NetGains adds the company's domain as an alias on Trove.M365, so users send from their normal address.<br>
          <span class="tc">To confirm: SPF and DKIM records for the Trove.M365 mail server are set on the customer's DNS at onboarding.</span>
          <span class="tc">To confirm: sign-in works when Microsoft Entra ID is down.</span></p>
        </li>
        <li>
          <span class="num" aria-hidden="true">02</span>
          <p><span class="lead-in">Every working day.</span> Trove.M365 archives Microsoft 365 mail, Teams chat and OneDrive files in real time. The copy sits on a full mail server in India on NetGains FlexCloud, outside Microsoft.</p>
        </li>
        <li>
          <span class="num" aria-hidden="true">03</span>
          <p><span class="lead-in">Microsoft 365 goes down.</span> Users open their archive mailbox in Webmail, or in Outlook over IMAP. There is no add-in to install.</p>
        </li>
        <li>
          <span class="num" aria-hidden="true">04</span>
          <p><span class="lead-in">Everything is where they left it.</span> Every folder is intact and there is nothing to restore. Users see the mail, chat and OneDrive files that were in Microsoft 365 just before it went down.</p>
        </li>
        <li>
          <span class="num" aria-hidden="true">05</span>
          <p><span class="lead-in">Users read, reply and send.</span> Replies go out from the user's normal address.</p>
        </li>
        <li>
          <span class="num" aria-hidden="true">06</span>
          <p><span class="lead-in">New inbound mail arrives on Trove.M365.</span> It comes by the route the company chose in advance; the two routes are set out below.</p>
        </li>
        <li>
          <span class="num" aria-hidden="true">07</span>
          <p><span class="lead-in">Microsoft 365 comes back.</span><br>
          <span class="tc">To confirm: how mail sent and received on Trove.M365 during the outage reaches the Microsoft 365 mailboxes.</span></p>
        </li>
      </ol>
    </div>
  </div>
</section>

<section class="band alt" id="levels">
  <div class="wrap">
    <div class="band-head">
      <p class="eyebrow"><span class="n">04</span>Levels</p>
      <h2>Choose the level of continuity by your RPO and RTO</h2>
      <p class="lede">Trove.M365 offers three levels, and the company picks one from its recovery targets. RTO is how long users can be without email. RPO is how much recent mail the company can afford to be missing.</p>
    </div>

    <div class="levels">
      <article class="level">
        <p class="tier"><span class="b">01</span>Level one</p>
        <h3>Live Archive</h3>
        <dl>
          <dt>What users can do</dt>
          <dd>Read, search, reply and send from the archive mailbox in Webmail or Outlook</dd>
          <dt>What it protects</dt>
          <dd>Access to everything received before the outage</dd>
        </dl>
        <p class="fit"><b>Typical fit</b>Teams that can work and reply from existing mail while new inbound mail waits in Microsoft's queue</p>
      </article>

      <article class="level featured">
        <p class="tier"><span class="b">02</span>Level two</p>
        <h3>Live Archive + receive</h3>
        <dl>
          <dt>What users can do</dt>
          <dd>Level 1, plus new inbound mail arrives on the Trove.M365 mail server</dd>
          <dt>What it protects</dt>
          <dd>Inbound orders, tickets and customer mail</dd>
        </dl>
        <p class="fit"><b>Typical fit</b>Support desks, sales, operations</p>
      </article>

      <article class="level">
        <p class="tier"><span class="b">03</span>Level three</p>
        <h3>Full mail flow on Trove.M365</h3>
        <dl>
          <dt>What users can do</dt>
          <dd>Level 2, with all inbound and outbound mail for the domain running through Trove.M365 for as long as the outage lasts</dd>
          <dt>What it protects</dt>
          <dd>The full working day</dd>
        </dl>
        <p class="fit"><b>Typical fit</b>Regulated firms and any team with same-day commitments</p>
      </article>
    </div>

    <p style="margin:20px 0 0"><span class="tc">To confirm: the RTO and RPO NetGains will commit to for each level, in minutes, and whether levels can differ by department within one tenant.</span></p>
  </div>
</section>

<section class="band" id="receive">
  <div class="wrap">
    <div class="band-head">
      <p class="eyebrow"><span class="n">05</span>Inbound mail</p>
      <h2>Two ways to receive new mail during an outage</h2>
      <p class="lede">The company chooses in advance how inbound mail reaches Trove.M365. The SPAMFence route needs no DNS change while the outage is running, which is why it suits a short RTO.</p>
      <p><span class="tc">To confirm: the SPAMFence route has been tested end to end with a Microsoft 365 tenant.</span></p>
    </div>

    <div class="diagram">
      <svg viewBox="0 0 640 184" role="img" aria-label="Inbound mail arrives at the domain, passes through SPAMFence, and is delivered either to Microsoft 365 day to day or to Trove.M365 during an outage.">
        <rect class="dg-node" x="6" y="68" width="128" height="46" rx="8"/>
        <text class="dg-t" x="70" y="88" text-anchor="middle">Inbound mail</text>
        <text class="dg-s" x="70" y="101" text-anchor="middle">sender → your domain</text>

        <path class="dg-line" d="M134 91 H192"/>
        <text class="dg-label" x="163" y="83" text-anchor="middle">MX</text>

        <rect class="dg-node blue" x="192" y="58" width="142" height="66" rx="8"/>
        <text class="dg-t" x="263" y="79" text-anchor="middle">SPAMFence</text>
        <text class="dg-s" x="263" y="93" text-anchor="middle">filters mail, then</text>
        <text class="dg-s" x="263" y="104" text-anchor="middle">decides where</text>

        <path class="dg-line" d="M334 91 H372 V44 H406"/>
        <path class="dg-line hot" d="M334 91 H372 V138 H406"/>
        <text class="dg-label" x="366" y="37" text-anchor="end">day to day</text>
        <text class="dg-label hot" x="366" y="153" text-anchor="end">during an outage</text>

        <rect class="dg-node" x="406" y="20" width="228" height="48" rx="8"/>
        <text class="dg-t" x="422" y="40">Microsoft 365</text>
        <text class="dg-s" x="422" y="54">Exchange Online mailboxes</text>

        <rect class="dg-node up" x="406" y="114" width="228" height="48" rx="8"/>
        <text class="dg-t inv" x="422" y="134">Trove.M365</text>
        <text class="dg-s inv" x="422" y="148">users read, reply and send</text>
      </svg>
    </div>

    <div class="routes">
      <article class="route a">
        <p class="tag">Route A · no DNS change</p>
        <h3>SPAMFence MX</h3>
        <p>Day to day, the domain's MX records point to SPAMFence, which filters mail and delivers it to Microsoft 365. During an outage, SPAMFence delivers to Trove.M365 instead.</p>
        <div class="kv">
          <div><span class="k">Day to day</span><span class="v">MX → SPAMFence → Microsoft 365</span></div>
          <div><span class="k">During an outage</span><span class="v">SPAMFence → Trove.M365</span></div>
          <div><span class="k">DNS change</span><span class="v" style="color:#087a41">None</span></div>
        </div>
      </article>

      <article class="route b">
        <p class="tag">Route B · DNS change</p>
        <h3>Switch MX at the time</h3>
        <p>Day to day, the MX records point to Microsoft 365. During an outage, the company changes its MX records to Trove.M365. It takes effect as DNS caches expire, so the TTL should be lowered in advance.</p>
        <div class="kv">
          <div><span class="k">Day to day</span><span class="v">MX → Microsoft 365</span></div>
          <div><span class="k">During an outage</span><span class="v">MX → Trove.M365</span></div>
          <div><span class="k">DNS change</span><span class="v" style="color:#8a5b0b">Yes — lower TTL in advance</span></div>
        </div>
      </article>
    </div>

    <p style="margin:18px 0 0;max-width:78ch;font-size:.93rem;color:var(--body)">Mail that Microsoft had already accepted before the switch stays in Microsoft's queue and is delivered when service returns. <span class="tc">To confirm: whether SPAMFence switches delivery automatically or on instruction, and how long the switch takes.</span></p>
  </div>
</section>

<section class="band alt" id="why">
  <div class="wrap">
    <div class="why-grid">
      <div class="sticky">
        <p class="eyebrow"><span class="n">06</span>Why NetGains</p>
        <h2>An email company, running its own mail on the product</h2>
        <p class="lede">NetGains has run business email since 2003, and email is the core of every product it builds.</p>
        <p style="margin-top:22px"><a class="btn" href="mailto:sales@netgainstechnologies.com">Book an outage drill</a></p>
      </div>
      <ul class="why-list">
        <li><span class="ck" aria-hidden="true">✓</span><div><span class="k">Held in India, outside Microsoft</span><span class="v">The Live Archive runs on NetGains FlexCloud in India.</span></div></li>
        <li><span class="ck" aria-hidden="true">✓</span><div><span class="k">In production today</span><span class="v">91,227 emails and 35,955 Teams messages archived on Trove.M365, and NetGains runs its own company mail on the product.<br><span class="tc">To confirm: update these counts on the day of publishing.</span></span></div></li>
        <li><span class="ck" aria-hidden="true">✓</span><div><span class="k">A long archiving record</span><span class="v">More than 50,000 mailboxes on the earlier Trove archive platform.</span></div></li>
        <li><span class="ck" aria-hidden="true">✓</span><div><span class="k">An email company at scale</span><span class="v">7–8 million emails a day across NetGains platforms, more than 200,000 business mailboxes on OfficeConnect, and 100% SMTP uptime over the past five years.</span></div></li>
        <li><span class="ck" aria-hidden="true">✓</span><div><span class="k">Works with Microsoft, not against it</span><span class="v">NetGains is a Microsoft partner and supplies Microsoft 365 itself. Trove.M365 sits beside the tenant and changes nothing in day-to-day use.</span></div></li>
      </ul>
    </div>

    <div class="statband" style="margin-top:clamp(28px,4vw,44px)">
      <div class="stat"><span class="v">7–8 M</span><span class="l">emails a day across NetGains platforms</span></div>
      <div class="stat"><span class="v">200,000+</span><span class="l">business mailboxes on OfficeConnect</span></div>
      <div class="stat"><span class="v">100%</span><span class="l">SMTP uptime over the past five years</span></div>
      <div class="stat"><span class="v">2003</span><span class="l">running business email since</span></div>
    </div>

    <div class="asset" style="margin-top:clamp(24px,3.4vw,36px)">
      <div>
        <p class="eyebrow"><span class="n">+</span>Second platform</p>
        <h2>If you want a second mail platform as well</h2>
      </div>
      <div>
        <p style="margin:0;font-size:.97rem;line-height:1.65;color:#334155">Some companies keep a group of critical users on an independent mail platform all year. OfficeConnect with SmartHybrid does this: those mailboxes run on NetGains infrastructure in India while the rest of the company stays on Microsoft 365.<br><span class="tc">To confirm: this is an accurate one-line description of SmartHybrid.</span></p>
      </div>
    </div>
  </div>
</section>

<section class="band" id="between-outages">
  <div class="wrap">
    <div class="asset" style="background:linear-gradient(135deg,#f4faf6,#ffffff 60%);border-color:#cfe9d9">
      <div>
        <p class="eyebrow" style="color:#087a41"><span class="n" style="background:var(--green-tint);color:#087a41">07</span>Between outages</p>
        <h2>Archiving is a cost. With Trove.M365, it becomes an asset.</h2>
        <p class="lede">The same Live Archive that carries users through an outage is in use every other day of the year.</p>
      </div>
      <ul>
        <li><span><b>No restore requests:</b> the mail archive is already a mailbox, so users find old mail themselves.</span></li>
        <li><span><b>Deleted-message recovery and legal holds:</b> mail a user deletes in Microsoft 365 stays in the archive.</span></li>
        <li><span><b>Conversational Search:</b> ask a plain-English question and get the answer from mail and Teams chat.</span></li>
        <li><span><b>Mail from outside Microsoft 365:</b> IMAP mailboxes and legacy PST files go into the same archive.</span></li>
        <li><span><b>Priced under Microsoft's own archive add-on.</b><br><span class="tc">To confirm: whether "from ₹85 per user per month" may be published. Price deliberately omitted until confirmed.</span></span></li>
      </ul>
    </div>
  </div>
</section>

<section class="band alt" id="faq">
  <div class="wrap">
    <div class="band-head">
      <p class="eyebrow"><span class="n">08</span>Questions buyers ask</p>
      <h2>Frequently asked</h2>
      <p class="lede">These are the questions a buyer puts to an AI engine or a search box before they call anyone. The answers are the same.</p>
    </div>

    <div class="faq">
      <details open>
        <summary>How can a company in India keep access to email during a Microsoft 365 outage?</summary>
        <div class="a"><p>Keep Microsoft 365, and add a precaution: a Live Archive of every mailbox, held outside Microsoft. NetGains Trove.M365 keeps that copy in India, and each user opens it as a mailbox in Webmail or Outlook the moment Exchange Online stops.</p></div>
      </details>
      <details>
        <summary>Is an email archive the same as email continuity?</summary>
        <div class="a"><p>Usually not. Most archives are compliance storage and are not built for daily use. Trove.M365 is a live archive on a full mail server, so the same copy serves compliance and keeps users working during an outage.</p></div>
      </details>
      <details>
        <summary>Can users send and receive email while Exchange Online is down?</summary>
        <div class="a"><p>Yes. Users send from their normal address on the mail server built into Trove.M365. New inbound mail reaches it either through SPAMFence, with no DNS change, or by switching the domain's MX records. The company chooses the route from its RPO and RTO targets.</p></div>
      </details>
      <details>
        <summary>Can users reach OneDrive files and Teams chat during an outage?</summary>
        <div class="a"><p>Yes. Trove.M365 archives OneDrive files and Teams chat in real time alongside mail, and users can open them from the archive during an outage.</p><p class="tc">To confirm: chat is read-only in Trove.M365.</p></div>
      </details>
      <details>
        <summary>Do users need new software?</summary>
        <div class="a"><p>No. They use a browser for webmail, or add the mailbox as an IMAP account in the mail client they already have.</p></div>
      </details>
      <details>
        <summary>Where is the data stored?</summary>
        <div class="a"><p>In India, on NetGains FlexCloud, outside Microsoft. The archive does not sit in the Microsoft 365 tenant, which is why it stays reachable when Microsoft 365 does not.</p></div>
      </details>
      <details>
        <summary>How do we know it will work on the day?</summary>
        <div class="a"><p>NetGains runs an outage drill on your tenant: a group of users works from Trove.M365 for an agreed period, and you measure the result against your RTO.</p></div>
      </details>
    </div>
  </div>
</section>

<section class="band" id="related">
  <div class="wrap">
    <div class="band-head">
      <p class="eyebrow"><span class="n">→</span>Related reading</p>
      <h2>Go deeper on archive access</h2>
      <p class="lede">Two companion pieces on the same outage, and the longer case for a live archive.</p>
    </div>
    <div class="routes">
      <article class="route">
        <p class="tag" style="background:#eff7fd;color:#0b4a78">Microsoft 365</p>
        <h3><a href="/blog/access-archived-email-microsoft-365-outage/" style="color:inherit">How to access archived email during a Microsoft 365 outage</a></h3>
        <p>The step-by-step view: where the primary mailbox, the Online Archive and Trove.M365 each stop and start when Exchange Online is unavailable.</p>
      </article>
      <article class="route">
        <p class="tag" style="background:#eff7fd;color:#0b4a78">Trove.M365</p>
        <h3><a href="/blog/trove-m365-email-archiving/" style="color:inherit">Microsoft 365 email archiving: more than storage</a></h3>
        <p>What a live archive does between outages — retention, legal hold, conversational search and PST ingestion on the same copy.</p>
      </article>
    </div>
  </div>
</section>

<section class="cta-band" id="drill">
  <div class="wrap cta-inner">
    <div>
      <p class="eyebrow"><span class="n">→</span>Next step</p>
      <h2>Book a 20-minute outage drill on your own tenant.</h2>
      <p>A group of your users works from Trove.M365 for an agreed period. You measure the result against your own RTO, before the next Microsoft 365 outage decides it for you.</p>
      <p><span class="tc">To confirm: sales will honour the outage drill as offered.</span></p>
    </div>
    <div class="cta-actions">
      <a class="btn btn-white" href="mailto:sales@netgainstechnologies.com">sales@netgainstechnologies.com</a>
      <a class="btn btn-outline-white" href="tel:+912248966000">+91 22 4896 6000</a>
      <p class="cta-meta">Written for IT heads and CIOs of Indian companies on Microsoft 365.</p>
    </div>
  </div>
</section>`;

export function Microsoft365OutageEmailContinuity(_props: Record<string, unknown>) {
  return (
    <div
      id="m365-continuity-article"
      className="m365-continuity infographic-isolation-wrapper"
      dangerouslySetInnerHTML={{ __html: articleMarkup }}
    />
  );
}
