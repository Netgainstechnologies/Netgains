interface OutageAccessAnswerProps {
  onNavigate?: (page: string) => void;
}

export function OutageAccessAnswer({ onNavigate }: OutageAccessAnswerProps) {
  const outageGuide = "/blog/access-archived-email-microsoft-365-outage/";
  const continuityGuide = "/blog/microsoft-365-outage-email-continuity/";

  return (
    <section aria-labelledby="outage-access-heading" className="border-y border-blue-100 bg-blue-50/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#0061bb]">
          Exchange Online continuity
        </p>
        <h2 id="outage-access-heading" className="mb-4 text-2xl font-bold text-gray-950 sm:text-3xl">
          Read previously captured email from the separate archive during a disruption
        </h2>
        <div className="max-w-4xl space-y-4 text-base leading-7 text-gray-700 sm:text-lg">
          <p>
            During an Exchange Online disruption, authorized staff can use archive webmail or a
            configured Outlook IMAP account to read previously captured email from the separate
            Trove.M365 archive. Previously captured mail opens with its original folder structure
            intact and requires no restore step.
          </p>
          <p>
            Trove.M365 captures eligible mail and attachments from Exchange Online primary
            mailboxes and Online Archive folders on the configured schedule. The archive copy is
            hosted on NetGains FlexCloud in India, and NetGains support is reachable 24×7.
          </p>
          <p>
            Previously captured Teams conversations are available in Trove&apos;s Chat Archive.
            OneDrive archiving is built in; confirm file capture availability for each deployment.
            AI search and thread summaries help people find and understand captured records, while
            document extraction can surface invoices, quotes and purchase orders for review.
          </p>
          <a
            href={outageGuide}
            onClick={(event) => {
              if (onNavigate) {
                event.preventDefault();
                onNavigate(outageGuide);
              }
            }}
            className="inline-flex min-h-11 items-center font-semibold text-[#0061bb] underline decoration-2 underline-offset-4 hover:text-blue-800"
          >
            Learn how to access archived email during a Microsoft 365 outage
          </a>
          <p>
            For the broader continuity plan—including inbound routing, recovery targets and outage
            drills—read the{" "}
            <a
              href={continuityGuide}
              onClick={(event) => {
                if (onNavigate) {
                  event.preventDefault();
                  onNavigate(continuityGuide);
                }
              }}
              className="font-semibold text-[#0061bb] underline decoration-2 underline-offset-4 hover:text-blue-800"
            >
              Microsoft 365 outage email continuity guide
            </a>.
          </p>
        </div>
      </div>
    </section>
  );
}
