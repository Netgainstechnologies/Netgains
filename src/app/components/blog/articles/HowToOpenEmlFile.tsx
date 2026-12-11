import {
  ResponsiveArticleDiagram,
  articleLinkClass,
  articleTableClass,
} from "./ApprovedArticleElements";

export function HowToOpenEmlFile(_props: Record<string, unknown>) {
  return (
    <div className="space-y-6 text-base leading-7 text-gray-800 sm:text-lg">
      <p>
        To open an <code>.eml</code> file on Windows, right-click it in File Explorer and choose{" "}
        <strong>Open with → Outlook (new)</strong>. If Outlook is unavailable or you want to read a
        saved message locally, open it in the free Thunderbird desktop app using{" "}
        <strong>File → Open → Saved Message</strong>.{" "}
        <a className={articleLinkClass} href="https://support.microsoft.com/en-us/outlook/mail/open-eml-msg-and-oft-files-in-new-outlook-and-outlook-on-the-web">
          Microsoft&apos;s EML instructions
        </a>{" "}
        ·{" "}
        <a className={articleLinkClass} href="https://wiki.mozilla.org/Thunderbird/Support/menu">
          Thunderbird&apos;s File menu reference
        </a>
      </p>

      <ResponsiveArticleDiagram
        desktopSrc="/blog/diagrams/eml-file-open-options.webp"
        mobileSrc="/blog/diagrams/eml-file-open-options-mobile.webp"
        desktopWidth={1280}
        desktopHeight={545}
        mobileWidth={720}
        mobileHeight={759}
        lead
        alt="Ways to open a saved EML file using new Outlook for Windows, Outlook on the web, or Thunderbird for local access."
      />

      <nav aria-label="Article contents" className="rounded-xl border border-gray-200 bg-gray-50 p-5">
        <h2 className="mb-3 text-xl font-bold text-gray-950">Table of Contents</h2>
        <ol className="list-decimal space-y-1 pl-6">
          <li><a className={articleLinkClass} href="#what-an-eml-file-contains">What an EML file contains</a></li>
          <li><a className={articleLinkClass} href="#open-an-eml-file-in-outlook">Open an EML file in Outlook</a></li>
          <li><a className={articleLinkClass} href="#open-an-eml-file-without-outlook">Open an EML file without Outlook</a></li>
          <li><a className={articleLinkClass} href="#fix-common-eml-file-problems">Fix common EML file problems</a></li>
          <li><a className={articleLinkClass} href="#frequently-asked-questions">Frequently asked questions</a></li>
        </ol>
      </nav>

      <section aria-labelledby="what-an-eml-file-contains">
        <h2 id="what-an-eml-file-contains" className="mb-4 text-2xl font-bold text-gray-950">What an EML file contains</h2>
        <p>
          An EML file holds a single email in Internet Message Format. It can include the From, To,
          Subject and Date fields, the message body and attachments embedded using MIME. A message
          may also contain links to files or images stored elsewhere. Those links can still require
          an internet connection, the original service and permission to open the content.{" "}
          <a className={articleLinkClass} href="https://www.rfc-editor.org/rfc/rfc5322.html">Internet Message Format</a>{" "}
          · <a className={articleLinkClass} href="https://www.rfc-editor.org/rfc/rfc2045.html">MIME message bodies</a>
        </p>
        <ResponsiveArticleDiagram
          desktopSrc="/blog/diagrams/eml-file-contents.webp"
          mobileSrc="/blog/diagrams/eml-file-contents-mobile.webp"
          desktopWidth={1280}
          desktopHeight={562}
          mobileWidth={720}
          mobileHeight={879}
          alt="An example EML file containing email headers, a message body and an embedded attachment, with a separate link pointing to a file stored elsewhere."
        />
      </section>

      <section aria-labelledby="open-an-eml-file-in-outlook">
        <h2 id="open-an-eml-file-in-outlook" className="mb-4 text-2xl font-bold text-gray-950">Open an EML file in Outlook</h2>
        <h3 className="mb-3 text-xl font-bold text-gray-950">New Outlook for Windows</h3>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Save the <code>.eml</code> file to a location you can access in File Explorer.</li>
          <li>Right-click the file, select <strong>Open with</strong> and choose <strong>Outlook (new)</strong>. You can also drag the file from File Explorer onto the reading pane in new Outlook.</li>
          <li>Check that the sender, subject and message date match the email you expected. The message window will show embedded attachments when the export contains them. <a className={articleLinkClass} href="https://support.microsoft.com/en-us/outlook/mail/open-eml-msg-and-oft-files-in-new-outlook-and-outlook-on-the-web">Microsoft&apos;s EML instructions</a></li>
        </ol>
        <h3 className="mb-3 mt-7 text-xl font-bold text-gray-950">Outlook on the web</h3>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Sign in to Outlook on the web and open the folder on your computer that contains the <code>.eml</code> file.</li>
          <li>Drag the file from File Explorer onto the Outlook reading pane. Use this method when the web app is available and your organization allows the file to be opened there. <a className={articleLinkClass} href="https://support.microsoft.com/en-us/outlook/mail/open-eml-msg-and-oft-files-in-new-outlook-and-outlook-on-the-web">Microsoft&apos;s Outlook on the web instructions</a></li>
        </ol>
      </section>

      <section aria-labelledby="open-an-eml-file-without-outlook">
        <h2 id="open-an-eml-file-without-outlook" className="mb-4 text-2xl font-bold text-gray-950">Open an EML file without Outlook</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Open your organization&apos;s approved copy of <strong>Mozilla Thunderbird</strong>. If you can install it on your own device, download it from the official Thunderbird site.</li>
          <li>In Thunderbird, go to <strong>File → Open → Saved Message</strong> and select the local <code>.eml</code> file. Depending on the version, the <strong>File</strong> menu may show <strong>Open Saved Message</strong> directly.</li>
          <li>Read the message in the window that opens. A saved message body and embedded attachments can be read locally. External links or remote images may require a connection. <a className={articleLinkClass} href="https://www.thunderbird.net/">Download Thunderbird</a> · <a className={articleLinkClass} href="https://wiki.mozilla.org/Thunderbird/Support/menu">Thunderbird&apos;s File menu reference</a></li>
        </ol>
        <blockquote className="mt-6 border-l-4 border-[#0061bb] bg-blue-50 p-5">
          <strong>For exported business email.</strong> Use an approved local app and keep the file
          in an approved location. Thunderbird blocks remote images by default. Keep that protection
          in place for unfamiliar messages and follow your organization&apos;s process for suspicious
          attachments.{" "}
          <a className={articleLinkClass} href="https://support.mozilla.org/en-US/kb/remote-content-in-messages">Thunderbird&apos;s remote content settings</a>
        </blockquote>
      </section>

      <section aria-labelledby="fix-common-eml-file-problems">
        <h2 id="fix-common-eml-file-problems" className="mb-4 text-2xl font-bold text-gray-950">Fix common EML file problems</h2>
        <div className="overflow-x-auto">
          <table className={articleTableClass}>
            <thead><tr><th>What you see</th><th>What to check</th></tr></thead>
            <tbody>
              <tr><td>Double-clicking opens the wrong app.</td><td>In Windows, right-click the file and use <strong>Open with</strong> to choose Outlook or Thunderbird for this file.</td></tr>
              <tr><td>The message opens blank or shows raw text.</td><td>Check that the file has been fully downloaded and ends in <code>.eml</code>. Open it in another supported email client. If it still fails, export or download it again from the source.</td></tr>
              <tr><td>An attachment or image is missing.</td><td>See whether the message contains an embedded attachment, a blocked remote image or a link to a cloud file. Check the source archive if you expected the actual file to be included in the export.</td></tr>
              <tr><td>The file ends in <code>.msg</code> or <code>.pst</code>.</td><td>Use an app that supports the original format. <code>.msg</code> is another individual message format, while a <code>.pst</code> is an Outlook data file that can contain multiple folders and messages.</td></tr>
            </tbody>
          </table>
        </div>
        <blockquote className="border-l-4 border-[#0061bb] bg-blue-50 p-5">
          <strong>Working with Trove.M365 exports?</strong> Trove.M365 lists PST and EML export
          options. Use EML when you need to read or share an individual message and your role and
          policy permit it. Keep the original export if it is part of an audit or investigation.{" "}
          <a className={articleLinkClass} href="/service/trove-m365/">Explore Trove.M365</a>
        </blockquote>
      </section>

      <section aria-labelledby="frequently-asked-questions">
        <h2 id="frequently-asked-questions" className="mb-4 text-2xl font-bold text-gray-950">Frequently asked questions</h2>
        <h3 className="mb-2 mt-6 text-xl font-bold text-gray-950">Can I open an EML file offline?</h3>
        <p>Yes. Save the file locally and open it in an app such as Thunderbird. The message body and embedded attachments can be read offline. Cloud links and remote images depend on the services that host them.</p>
        <h3 className="mb-2 mt-6 text-xl font-bold text-gray-950">Do I need an Outlook account to open an EML file?</h3>
        <p>Thunderbird can open a saved <code>.eml</code> file directly from disk. Outlook on the web requires access to the web app and a working sign-in. <a className={articleLinkClass} href="https://wiki.mozilla.org/Thunderbird/Support/menu">Thunderbird&apos;s File menu reference</a> · <a className={articleLinkClass} href="https://support.microsoft.com/en-us/outlook/mail/open-eml-msg-and-oft-files-in-new-outlook-and-outlook-on-the-web">Microsoft&apos;s EML instructions</a></p>
        <h3 className="mb-2 mt-6 text-xl font-bold text-gray-950">Can I open an EML file without uploading it?</h3>
        <p>Yes. In the Thunderbird desktop app, use <strong>File → Open → Saved Message</strong> and select the <code>.eml</code> file on your computer. Thunderbird reads the saved message and embedded attachments from disk. Keep remote content blocked if you want to avoid connecting to servers referenced by the message. <a className={articleLinkClass} href="https://wiki.mozilla.org/Thunderbird/Support/menu">Thunderbird&apos;s File menu reference</a> · <a className={articleLinkClass} href="https://support.mozilla.org/en-US/kb/remote-content-in-messages">Thunderbird&apos;s remote content settings</a></p>
      </section>

      <p className="border-t border-gray-200 pt-6">
        <strong>Related reading</strong> ·{" "}
        <a className={articleLinkClass} href="/blog/access-archived-email-microsoft-365-outage/">How to Access Archived Email During a Microsoft 365 Outage</a>{" "}
        · <a className={articleLinkClass} href="/blog/trove-m365-email-archiving/">Microsoft 365 Email Archiving</a>
      </p>
    </div>
  );
}
