import {
  ResponsiveArticleDiagram,
  articleLinkClass,
  articleTableClass,
} from "./ApprovedArticleElements";

export function AccessArchivedEmailOutage(_props: Record<string, unknown>) {
  return (
    <div className="space-y-6 text-base leading-7 text-gray-800 sm:text-lg">
      <p>
        During the November 12–13, 2026 Microsoft 365 outage, many users lost access to Exchange
        Online. <strong>The primary mailbox and Microsoft&apos;s In-Place Archive, also called Online
        Archive, both depend on Exchange Online.</strong> When that connection is unavailable, staff
        can lose access to their current inbox and their archived mail at the same time.{" "}
        <a className={articleLinkClass} href="https://www.365fanatic.com/wp-content/uploads/2026/11/postincidentreport-mo1550821.pdf">Microsoft&apos;s incident report</a>{" "}
        · <a className={articleLinkClass} href="https://learn.microsoft.com/en-us/purview/enable-archive-mailboxes">Microsoft&apos;s In-Place Archive documentation</a>
      </p>
      <p>
        NetGains&apos; own <strong>Trove.M365 Live Archive</strong> remained accessible throughout
        the disruption, according to our team&apos;s account. Trove keeps previously captured mail in
        a separate mailbox hosted on <strong>NetGains FlexCloud in India</strong>. Staff can open the
        archive in webmail or Outlook over IMAP, with their folders intact and no restore step.{" "}
        <strong>NetGains support is reachable 24×7.</strong>{" "}
        <a className={articleLinkClass} href="/blog/trove-m365-email-archiving/">About Trove.M365 Live Archive</a>
      </p>
      <ResponsiveArticleDiagram
        desktopSrc="/blog/diagrams/microsoft-365-outage-email-access.webp"
        mobileSrc="/blog/diagrams/microsoft-365-outage-email-access-mobile.webp"
        desktopWidth={1280}
        desktopHeight={538}
        mobileWidth={720}
        mobileHeight={856}
        lead
        alt="The Microsoft 365 primary mailbox and In-Place Archive both depend on Exchange Online. Trove.M365 stores previously captured mail on NetGains FlexCloud in India and provides a separate route through archive webmail or Outlook over IMAP."
      />

      <nav aria-label="Article contents" className="rounded-xl border border-gray-200 bg-gray-50 p-5">
        <h2 className="mb-3 text-xl font-bold text-gray-950">Table of Contents</h2>
        <ol className="list-decimal space-y-1 pl-6">
          <li><a className={articleLinkClass} href="#what-is-netgains-trovem365">What is NetGains Trove.M365?</a></li>
          <li><a className={articleLinkClass} href="#what-happened">What happened on November 12–13, 2026</a></li>
          <li><a className={articleLinkClass} href="#live-archive-and-cold-storage">Live Archive and cold storage during an outage</a></li>
          <li><a className={articleLinkClass} href="#how-to-open-trovem365">How to open Trove.M365 when Exchange Online is down</a></li>
          <li><a className={articleLinkClass} href="#archive-options">Online Archive, Microsoft 365 Backup and Trove.M365</a></li>
          <li><a className={articleLinkClass} href="#test-archive-access">How to test archive access before the next outage</a></li>
          <li><a className={articleLinkClass} href="#frequently-asked-questions">Frequently asked questions</a></li>
        </ol>
      </nav>

      <section aria-labelledby="what-is-netgains-trovem365">
        <h2 id="what-is-netgains-trovem365" className="mb-4 text-2xl font-bold text-gray-950">What is NetGains Trove.M365?</h2>
        <p><strong>NetGains Trove.M365 is an AI-powered live archive for Microsoft 365 email and Teams conversations.</strong> The archive is hosted on NetGains FlexCloud in India. Authorized staff can read and search captured information directly, and IT can use the same archive to manage retention and respond to discovery requests. <a className={articleLinkClass} href="/service/trove-m365/">Explore Trove.M365</a></p>
        <h3 className="mb-3 mt-6 text-xl font-bold text-gray-950">Key features</h3>
        <div className="overflow-x-auto">
          <table className={articleTableClass}>
            <thead><tr><th>Feature</th><th>What your team can do</th></tr></thead>
            <tbody>
              <tr><td><strong>Live email archive</strong></td><td>Capture mail and attachments from Exchange Online primary mailboxes and Online Archive folders covered by policy. Open the captured mail in its familiar folder structure through archive webmail or Outlook over IMAP.</td></tr>
              <tr><td><strong>Teams Chat Archive</strong></td><td>Search and read previously captured Teams chats, channel conversations and meeting chats in Trove.</td></tr>
              <tr><td><strong>AI search and document extraction</strong></td><td>Find messages by meaning, summarize long threads, and extract invoices, quotations and purchase orders from archived email for review.</td></tr>
              <tr><td><strong>Retention, eDiscovery and SPAMFence</strong></td><td>Apply retention policies, search and export records for investigations, and flag suspected phishing, exposed credentials and sensitive personal information for review.</td></tr>
              <tr><td><strong>Executive dashboards and workforce tools</strong></td><td>Surface open quotes, finance follow-ups and other items from the archive. Use existing Teams activity to support attendance records, timesheets and manager review.</td></tr>
              <tr><td><strong>OKF Knowledge Base and training</strong></td><td>Combine company documents with records proposed by AI from the archive. A second person ratifies proposed records before publication. Department heads can approve FAQs for their teams, and managers can use training and 30–60–90-day onboarding plans.</td></tr>
            </tbody>
          </table>
        </div>
        <p>OneDrive archiving is built in. Confirm file capture availability for your deployment with NetGains. <a className={articleLinkClass} href="/blog/trove-m365-email-archiving/">More about Trove.M365 archiving</a></p>
      </section>

      <section aria-labelledby="what-happened">
        <h2 id="what-happened" className="mb-4 text-2xl font-bold text-gray-950">What happened on November 12–13, 2026</h2>
        <p>Microsoft&apos;s final report says the Exchange Online disruption lasted about a day and affected Outlook across regions, as well as features of Teams and other Microsoft 365 services that depend on Exchange. The impact varied by region, connection method and time. <a className={articleLinkClass} href="https://www.365fanatic.com/wp-content/uploads/2026/11/postincidentreport-mo1550821.pdf">Microsoft&apos;s final post-incident report</a></p>
        <p>The disruption matters even when the message a team needs was sent days earlier. Sales may need to check the terms of a quotation, Finance may need a copy of an invoice, and Procurement may need the vendor&apos;s confirmation on a purchase order. Cisco ThousandEyes observed that some Outlook clients could still display previously downloaded messages. For mail beyond that local cache, staff need another readable copy. <a className={articleLinkClass} href="https://www.thousandeyes.com/blog/microsoft-365-outage-analysis-november-12-2026">Cisco ThousandEyes outage analysis</a></p>
      </section>

      <section aria-labelledby="live-archive-and-cold-storage">
        <h2 id="live-archive-and-cold-storage" className="mb-4 text-2xl font-bold text-gray-950">Live Archive and cold storage during an outage</h2>
        <p>Many organizations use cold storage to retain large volumes of email over the long term. If the storage tier requires a restore, the time to read a message includes retrieval and the work of making the restored copy usable. Azure Blob Storage says standard-priority archive retrieval can take up to 15 hours for objects under 10 GB. AWS lists typical S3 Glacier Deep Archive retrieval times of within 12 hours for standard requests and within 48 hours for bulk requests. Large restores can take longer. <a className={articleLinkClass} href="https://learn.microsoft.com/en-us/azure/storage/blobs/archive-rehydrate-overview">Azure archive retrieval</a> · <a className={articleLinkClass} href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/restoring-objects-retrieval-options.html">Amazon S3 archive retrieval</a></p>
        <p><strong>The Trove.M365 Live Archive is already a mailbox.</strong> Staff can open previously captured messages and attachments directly using webmail or IMAP, with no Outlook add-in. Microsoft 365 remains the system of record for the primary mailbox, and teams return to their usual inbox when it recovers. <a className={articleLinkClass} href="/blog/trove-m365-email-archiving/">Trove.M365 archiving guide</a></p>
        <div className="overflow-x-auto">
          <table className={articleTableClass}>
            <thead><tr><th>What teams need during an outage</th><th>Cold storage that requires a restore</th><th>Trove.M365 Live Archive</th></tr></thead>
            <tbody>
              <tr><td><strong>Read an urgent email</strong></td><td>Request retrieval, wait for the data to come online, then open it in a readable format.</td><td>Sign in to the archive mailbox and open the previously captured email.</td></tr>
              <tr><td><strong>Help many people at once</strong></td><td>IT may need to prioritize requests. Bulk restores can share retrieval limits, delaying access across teams.</td><td>Each authorized user can open their own archive mailbox directly.</td></tr>
              <tr><td><strong>Find the right message and attachment</strong></td><td>Depending on the setup, IT may need to export or import recovered mail before staff can browse it.</td><td>Browse the familiar folder structure or search the archive, then open any attachment included in the captured message.</td></tr>
              <tr><td><strong>Handle copies safely</strong></td><td>Choose where the restored copy will go, who can read it and how to manage it after recovery.</td><td>The captured copy stays in the archive mailbox under its existing access controls. Staff can return to their main inbox when Exchange Online recovers.</td></tr>
            </tbody>
          </table>
        </div>
        <ResponsiveArticleDiagram
          desktopSrc="/blog/diagrams/trove-live-archive-cold-storage.webp"
          mobileSrc="/blog/diagrams/trove-live-archive-cold-storage-mobile.webp"
          desktopWidth={1280}
          desktopHeight={550}
          mobileWidth={720}
          mobileHeight={888}
          alt="In a restore-first cold-storage setup, IT requests retrieval, makes a readable copy available and the employee opens the message. With the Trove.M365 Live Archive, the employee signs in, opens the original folder structure and reads the captured message without a restore."
        />
      </section>

      <section aria-labelledby="how-to-open-trovem365">
        <h2 id="how-to-open-trovem365" className="mb-4 text-2xl font-bold text-gray-950">How to open Trove.M365 when Exchange Online is down</h2>
        <p>If your mailbox is covered by a Trove.M365 archive policy, open the separate archive in webmail or select your configured Trove IMAP account in Outlook. You can read mail captured before the outage without running a restore.</p>
        <ol className="list-decimal space-y-3 pl-6">
          <li><strong>Open the separate archive mailbox.</strong> Use the archive webmail address and sign-in instructions your IT team supplied. If your Outlook client is already configured for archive IMAP, choose the archive account in the folder list. Use archive webmail if the Outlook client itself is unavailable.</li>
          <li><strong>Find the message you need.</strong> Browse your existing folder structure or search by sender and date, then narrow by subject. Open the message and check any attachment you need. If the message is missing, ask IT to review the mailbox&apos;s archive policy and last successful capture. <a className={articleLinkClass} href="/blog/trove-m365-email-archiving/">How Trove.M365 live archiving works</a></li>
          <li><strong>Reply or send from the archive address if outgoing mail is enabled.</strong> Recipients see the archive address, and the sent copy stays in the archive mailbox. Set this expectation with your team before they use the archive for a time-sensitive reply.</li>
        </ol>
        <p><strong>For IT teams tracking the outage</strong>, check <strong>Health → Service health</strong> in the Microsoft 365 admin center for Exchange Online updates. Record the incident ID in your team&apos;s incident log. Microsoft&apos;s public status page is also an option if admin center sign-in is affected. <a className={articleLinkClass} href="https://learn.microsoft.com/en-us/microsoft-365/enterprise/view-service-health?view=o365-worldwide">Microsoft 365 Service health guide</a> · <a className={articleLinkClass} href="https://status.cloud.microsoft/">Microsoft service status</a></p>
        <blockquote className="border-l-4 border-[#0061bb] bg-blue-50 p-5"><strong>Other places to look.</strong> An already downloaded message may be available in classic Outlook&apos;s local cache. An <code>.eml</code> export you saved earlier can be opened in an approved email client. <a className={articleLinkClass} href="https://support.microsoft.com/en-us/outlook/turn-on-cached-exchange-mode">Microsoft&apos;s Cached Exchange Mode guide</a> · <a className={articleLinkClass} href="/blog/how-to-open-eml-file/">How to open an EML file</a></blockquote>
      </section>

      <section aria-labelledby="archive-options">
        <h2 id="archive-options" className="mb-4 text-2xl font-bold text-gray-950">Online Archive, Microsoft 365 Backup and Trove.M365</h2>
        <div className="overflow-x-auto">
          <table className={articleTableClass}>
            <thead><tr><th>Option</th><th>What it is for</th><th>What to check during an outage</th></tr></thead>
            <tbody>
              <tr><td>Microsoft In-Place Archive (Online Archive)</td><td>Additional mailbox storage in Exchange Online, with policies that can move older items into the archive mailbox.</td><td>A mailbox access outage in Exchange Online can block both the primary mailbox and the In-Place Archive.</td></tr>
              <tr><td>Microsoft 365 Backup</td><td>Restoring protected mailbox content from a point in time.</td><td>Use an available restore point for recovery and check when the destination mailbox can accept the restore.</td></tr>
              <tr><td>Trove.M365 Live Archive</td><td>Reading and searching email already captured on NetGains FlexCloud.</td><td>Open the separately hosted mailbox through webmail or Outlook over IMAP. Captured mail is ready to read without a restore.</td></tr>
            </tbody>
          </table>
        </div>
        <p><a className={articleLinkClass} href="https://learn.microsoft.com/en-us/purview/enable-archive-mailboxes">Microsoft&apos;s archive mailbox guide</a> · <a className={articleLinkClass} href="https://learn.microsoft.com/en-us/microsoft-365/backup/backup-restore-data?view=o365-worldwide">Microsoft 365 Backup restore guide</a> · <a className={articleLinkClass} href="/service/trove-m365/">Trove.M365</a></p>
        <p>Trove captures mail on its configured archive schedule. During an Exchange outage, new messages sent to the regular Microsoft 365 address may be delayed at Microsoft. Once Microsoft delivers them and the archive&apos;s next successful capture runs, eligible messages can appear in Trove. <a className={articleLinkClass} href="https://www.365fanatic.com/wp-content/uploads/2026/11/postincidentreport-mo1550821.pdf">Microsoft&apos;s post-incident report on delayed mail delivery</a></p>
      </section>

      <section aria-labelledby="test-archive-access">
        <h2 id="test-archive-access" className="mb-4 text-2xl font-bold text-gray-950">How to test archive access before the next outage</h2>
        <ResponsiveArticleDiagram
          desktopSrc="/blog/diagrams/microsoft-365-archive-access-drill.webp"
          mobileSrc="/blog/diagrams/microsoft-365-archive-access-drill-mobile.webp"
          desktopWidth={1280}
          desktopHeight={521}
          mobileWidth={720}
          mobileHeight={966}
          alt="Three phases of a Trove.M365 archive access drill: share the archive webmail address, sign in and open a captured message with its attachment, then verify scheduled capture after Exchange Online recovers."
        />
        <ol className="list-decimal space-y-3 pl-6">
          <li><strong>Prepare a mailbox and share its archive sign-in instructions.</strong> Choose an employee mailbox covered by the archive policy. Pick test messages with known timestamps and attachments. Store the archive webmail address and sign-in instructions where staff can reach them during an incident.</li>
          <li><strong>Test mailbox loss and sign-in loss separately.</strong> Ask the employee to open a known archived message in webmail without using their Exchange mailbox. In a separate exercise, verify the approved archive sign-in route if Microsoft sign-in is unavailable.</li>
          <li><strong>Test the actual tasks staff need to do.</strong> Have the employee find a message, open its attachment and export it if permitted. If they plan to send or reply from the archive, test delivery to an external address and check the reply returns to the archive mailbox.</li>
          <li><strong>Reconcile after recovery.</strong> Once Exchange Online is healthy, check that capture has resumed and confirm whether test messages from the gap arrived in the archive. Record missing items, capture delays and the person responsible for remediation.</li>
        </ol>
        <blockquote className="border-l-4 border-[#0061bb] bg-blue-50 p-5"><strong>See the Live Archive in action.</strong> Ask NetGains to demonstrate how a user signs in to archive webmail, opens a message and retrieves its attachment while the Microsoft 365 mailbox is unavailable. <a className={articleLinkClass} href="/service/trove-m365/">Explore Trove.M365</a></blockquote>
      </section>

      <section aria-labelledby="frequently-asked-questions">
        <h2 id="frequently-asked-questions" className="mb-4 text-2xl font-bold text-gray-950">Frequently asked questions</h2>
        <h3 className="mb-2 mt-6 text-xl font-bold text-gray-950">Can I open the Microsoft 365 Online Archive when Exchange Online is down?</h3>
        <p>Microsoft&apos;s In-Place Archive, also called Online Archive, depends on Exchange Online. When an Exchange Online outage prevents you from connecting to that service, both your primary mailbox and your In-Place Archive can be unavailable. A separately hosted Trove.M365 Live Archive gives you another way to reach previously captured mail. <a className={articleLinkClass} href="https://learn.microsoft.com/en-us/purview/enable-archive-mailboxes">Microsoft&apos;s archive mailbox guide</a></p>
        <h3 className="mb-2 mt-6 text-xl font-bold text-gray-950">Can I send a reply from Trove.M365 during an outage?</h3>
        <p>Yes, when outgoing mail is enabled on the archive mailbox. The reply goes out from its archive address and the sent copy stays in that mailbox. Test the route before an outage so staff know which address recipients will see.</p>
        <h3 className="mb-2 mt-6 text-xl font-bold text-gray-950">When will delayed Microsoft 365 mail show up in the archive?</h3>
        <p>Microsoft has to deliver the message first. Trove can pick it up on a subsequent successful archive run if the mailbox and item are in scope. After service recovers, check for the messages your team expected to receive.</p>
        <h3 className="mb-2 mt-6 text-xl font-bold text-gray-950">Can I restore email from Microsoft 365 Backup during an outage?</h3>
        <p>Restoring requires an applicable restore point and the services needed to complete the restore. If your goal is to read a specific message immediately, check for an already readable copy in a local cache, an approved archive or an export. <a className={articleLinkClass} href="https://learn.microsoft.com/en-us/microsoft-365/backup/backup-restore-data?view=o365-worldwide">Microsoft 365 Backup restore guide</a></p>
      </section>

      <p className="border-t border-gray-200 pt-6"><strong>Related reading</strong> · <a className={articleLinkClass} href="/blog/how-to-open-eml-file/">How to Open an EML File With or Without Outlook</a> · <a className={articleLinkClass} href="/blog/extend-outlook-storage-microsoft-365/">How to Extend Outlook Storage in Microsoft 365</a> · <a className={articleLinkClass} href="/blog/trove-m365-email-archiving/">Microsoft 365 Email Archiving</a></p>
    </div>
  );
}
