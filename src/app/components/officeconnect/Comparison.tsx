import { Check, X } from "lucide-react";

/* ── Cell value types ── */
interface CellData {
  status: "yes" | "partial" | "no";
  note?: string;
}

type CellValue = CellData | string;

/* ── Compact constructors ── */
const y = (note?: string): CellData =>
  note !== undefined ? { status: "yes", note } : { status: "yes" };

const p = (note?: string): CellData =>
  note !== undefined ? { status: "partial", note } : { status: "partial" };

const n = (note?: string): CellData =>
  note !== undefined ? { status: "no", note } : { status: "no" };

/* ── Row shape ── */
interface ComparisonRow {
  feature: string;
  officeConnect: CellValue;
  smarterMail: CellValue;
  zimbra: CellValue;
  rediffmail: CellValue;
  m365: CellValue;
  google: CellValue;
  zoho: CellValue;
}

/* ── Platform definitions ── */
interface Platform {
  name: string;
  key: keyof Omit<ComparisonRow, "feature">;
  highlight: boolean;
}

const platforms: Platform[] = [
  {
    name: "OfficeConnect",
    key: "officeConnect",
    highlight: true,
  },
  {
    name: "SmarterMail",
    key: "smarterMail",
    highlight: false,
  },
  {
    name: "Zimbra",
    key: "zimbra",
    highlight: false,
  },
  {
    name: "Rediffmail Pro",
    key: "rediffmail",
    highlight: false,
  },
  {
    name: "M365 Business Basic",
    key: "m365",
    highlight: false,
  },
  {
    name: "Google WS / Starter",
    key: "google",
    highlight: false,
  },
  {
    name: "Zoho Mail / Workplace",
    key: "zoho",
    highlight: false,
  },
];

/* ─────────────────────────────────────────────
   COMPARISON DATA
   13 customer-facing comparison criteria
   ───────────────────────────────────────────── */

const comparisonData: ComparisonRow[] = [
  {
    feature: "Modern webmail UX",
    officeConnect: y("React/Next.js shell, dark mode, mobile-aware"),
    smarterMail: p("Angular SPA"),
    zimbra: p("jQuery era"),
    rediffmail: n("dated"),
    m365: y(),
    google: y(),
    zoho: y(),
  },

  {
    feature: "In-browser Office editor",
    officeConnect: y(".docx / .xlsx / .pptx — no upload round-trip"),
    smarterMail: n(),
    zimbra: n("Briefcase dead"),
    rediffmail: n(),
    m365: y("Web Apps"),
    google: y("Docs / Sheets"),
    zoho: y("Writer / Sheet"),
  },

  {
    feature: "Projects + Tasks",
    officeConnect: y("WorkHub"),
    smarterMail: n(),
    zimbra: n(),
    rediffmail: n(),
    m365: p("Planner add-on"),
    google: n("Tasks limited"),
    zoho: p("Projects add-on"),
  },

  {
    feature: "Workspace Home + analytics",
    officeConnect: y(
      "My Day · Tomorrow Note · performance dashboards"
    ),
    smarterMail: n(),
    zimbra: n(),
    rediffmail: n(),
    m365: p("Viva"),
    google: n(),
    zoho: p("Zoho One only"),
  },

  {
    feature: "Email → Task with reply capture",
    officeConnect: y("T-X-XXX public IDs · inbound match"),
    smarterMail: n(),
    zimbra: n(),
    rediffmail: n(),
    m365: p("Loop preview"),
    google: n(),
    zoho: p("via Projects"),
  },

  {
    feature: "Department / shared folders",
    officeConnect: y("HoD-managed access + dual-attribution audit"),
    smarterMail: n("user-only"),
    zimbra: p("Briefcase"),
    rediffmail: n(),
    m365: y("SharePoint"),
    google: y("Shared Drives"),
    zoho: y("WorkDrive"),
  },

  {
    feature: "Secure share with OTP",
    officeConnect: y(
      "Recipient verification by email · 60-min entry window"
    ),
    smarterMail: n(),
    zimbra: n(),
    rediffmail: n(),
    m365: p("E3+ only"),
    google: p("link expiry only"),
    zoho: p("link expiry only"),
  },

  {
    feature: "DRM-lite controls",
    officeConnect: y(
      "No-download · No-print · Single-view · view-limit"
    ),
    smarterMail: n(),
    zimbra: n(),
    rediffmail: n(),
    m365: p("E5 / Purview"),
    google: p("partial"),
    zoho: p("WorkDrive"),
  },

  {
    feature: "Per-file access log + IP geolocation",
    officeConnect: y("Who · when · where · UA · 7-year retention"),
    smarterMail: n(),
    zimbra: p("basic"),
    rediffmail: n(),
    m365: p("E3+ audit"),
    google: p("Vault paid"),
    zoho: p("higher tiers"),
  },

  {
    feature: "Modern SSO + WebAuthn + adaptive MFA",
    officeConnect: y("Built-in OIDC SSO · risk engine on roadmap"),
    smarterMail: n("LDAP only"),
    zimbra: p("SAML paid"),
    rediffmail: n(),
    m365: y(),
    google: y(),
    zoho: y("Directory"),
  },

  {
    feature: "Customer AD / Entra bridge",
    officeConnect: y("3-mode"),
    smarterMail: p("LDAP"),
    zimbra: p("federation"),
    rediffmail: n(),
    m365: y("native"),
    google: p("federation"),
    zoho: y("federation"),
  },

  {
    feature: "India data residency",
    officeConnect: y("India-resident"),
    smarterMail: "depends on host",
    zimbra: "depends",
    rediffmail: y("India"),
    m365: p("region paid"),
    google: p("region paid"),
    zoho: y("India DC opt"),
  },

  {
    feature: "AI assist",
    officeConnect: y("built-in + free"),
    smarterMail: n(),
    zimbra: n(),
    rediffmail: n(),
    m365: p("Copilot paid"),
    google: p("Gemini paid"),
    zoho: p("Zia paid"),
  },
];

/* ─────────────────────────────────────────────
   STATUS ICON
   ───────────────────────────────────────────── */

function StatusIcon({
  status,
  highlight = false,
}: {
  status: "yes" | "partial" | "no";
  highlight?: boolean;
}) {
  if (status === "yes") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-full flex-shrink-0"
        style={{
          width: 20,
          height: 20,
          background: highlight ? "#0060b4" : "#64748b",
          border: `1px solid ${
            highlight ? "#004f8f" : "#475569"
          }`,
        }}
        aria-hidden="true"
      >
        <Check
          style={{
            width: 12,
            height: 12,
            color: "#ffffff",
            strokeWidth: 3,
          }}
        />
      </span>
    );
  }

  if (status === "partial") {
    return (
      <span
        className="inline-flex items-center justify-center rounded-full flex-shrink-0"
        style={{
          width: 20,
          height: 20,
          background: "#fffbeb",
          border: "1px solid #fcd34d",
        }}
        aria-hidden="true"
      >
        <svg
          width="9"
          height="8"
          viewBox="0 0 9 8"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M4.5 0.5L8.5 7.5H0.5L4.5 0.5Z"
            fill="#d97706"
          />
        </svg>
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center justify-center rounded-full flex-shrink-0"
      style={{
        width: 20,
        height: 20,
        background: "#f1f5f9",
        border: "1px solid #94a3b8",
      }}
      aria-hidden="true"
    >
      <X
        style={{
          width: 12,
          height: 12,
          color: "#64748b",
          strokeWidth: 2.5,
        }}
      />
    </span>
  );
}

/* ─────────────────────────────────────────────
   DESKTOP CELL
   ───────────────────────────────────────────── */

function DesktopCell({
  value,
  highlight,
}: {
  value: CellValue;
  highlight: boolean;
}) {
  if (typeof value === "string") {
    return (
      <span
        className="text-sm leading-5"
        style={{
          color: highlight ? "#00579f" : "#475569",
          fontWeight: highlight ? 600 : 400,
        }}
      >
        {value}
      </span>
    );
  }

  const statusLabel =
    value.status === "yes"
      ? "Available"
      : value.status === "partial"
      ? "Partial / Add-on"
      : "Not available";

  return (
    <div
      className="flex items-start justify-center gap-2"
      role="img"
      aria-label={
        value.note
          ? `${statusLabel}: ${value.note}`
          : statusLabel
      }
    >
      <StatusIcon
        status={value.status}
        highlight={highlight}
      />

      {value.note && (
        <span
          className="text-sm leading-5"
          style={{
            color: highlight ? "#00579f" : "#475569",
            fontWeight: highlight ? 500 : 400,
            textAlign: "left",
            maxWidth: "155px",
          }}
          aria-hidden="true"
        >
          {value.note}
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MOBILE VALUE
   ───────────────────────────────────────────── */

function MobileValue({
  value,
  highlight,
}: {
  value: CellValue;
  highlight: boolean;
}) {
  if (typeof value === "string") {
    return (
      <span
        className="text-sm leading-5"
        style={{
          color: highlight ? "#00579f" : "#475569",
          fontWeight: highlight ? 600 : 400,
        }}
      >
        {value}
      </span>
    );
  }

  const statusLabel =
    value.status === "yes"
      ? "Available"
      : value.status === "partial"
      ? "Partial / Add-on"
      : "Not available";

  return (
    <div
      className="flex items-start gap-2 min-w-0"
      role="img"
      aria-label={
        value.note
          ? `${statusLabel}: ${value.note}`
          : statusLabel
      }
    >
      <StatusIcon
        status={value.status}
        highlight={highlight}
      />

      {value.note && (
        <span
          className="text-sm leading-5 min-w-0"
          style={{
            color: highlight ? "#00579f" : "#475569",
            fontWeight: highlight ? 500 : 400,
          }}
          aria-hidden="true"
        >
          {value.note}
        </span>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   MOBILE PLATFORM ROW
   ───────────────────────────────────────────── */

function MobilePlatformRow({
  platform,
  value,
}: {
  platform: Platform;
  value: CellValue;
}) {
  return (
    <div
      className="rounded-lg p-3"
      style={{
        background: platform.highlight
          ? "#eef6fd"
          : "#ffffff",
        border: platform.highlight
          ? "1px solid #c8dff2"
          : "1px solid #e2e8f0",
      }}
    >
      <div className="flex items-start gap-3 min-w-0">
        <div className="flex-1 min-w-0">
          <div
            className="text-xs mb-1.5"
            style={{
              color: platform.highlight
                ? "#00579f"
                : "#64748b",
              fontWeight: 700,
            }}
          >
            {platform.name}
          </div>

          <div className="min-w-0">
            <MobileValue
              value={value}
              highlight={platform.highlight}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   DESKTOP ROW
   ───────────────────────────────────────────── */

function DesktopTableRow({
  row,
  index,
}: {
  row: ComparisonRow;
  index: number;
}) {
  const values: Record<
    keyof Omit<ComparisonRow, "feature">,
    CellValue
  > = {
    officeConnect: row.officeConnect,
    smarterMail: row.smarterMail,
    zimbra: row.zimbra,
    rediffmail: row.rediffmail,
    m365: row.m365,
    google: row.google,
    zoho: row.zoho,
  };

  return (
    <tr
      style={{
        borderTop: "1px solid #cbd5e1",
        background:
          index % 2 === 0 ? "#ffffff" : "#f8fafc",
      }}
    >
      {/* Feature */}
      <td
        className="px-5 py-4 align-middle"
        style={{
          background:
            index % 2 === 0 ? "#ffffff" : "#f8fafc",
          borderRight: "1px solid #cbd5e1",
        }}
      >
        <span
          className="text-sm leading-5"
          style={{
            color: "#172033",
            fontWeight: 600,
          }}
        >
          {row.feature}
        </span>
      </td>

      {/* Platforms */}
      {platforms.map((platform) => (
        <td
          key={platform.key}
          className="px-3 py-4 align-middle text-center"
          style={{
            background: platform.highlight
              ? "#eaf4fc"
              : index % 2 === 0
              ? "#ffffff"
              : "#f8fafc",
            borderLeft: platform.highlight
              ? "1px solid #bfd8ed"
              : "1px solid #cbd5e1",
            borderRight: platform.highlight
              ? "1px solid #bfd8ed"
              : "none",
          }}
        >
          <DesktopCell
            value={values[platform.key]}
            highlight={platform.highlight}
          />
        </td>
      ))}
    </tr>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
   ───────────────────────────────────────────── */

export function OfficeConnectComparison() {
  return (
    <section
      id="comparison"
      className="py-16 md:py-20 bg-gradient-to-b from-white via-gray-50 to-white"
      aria-labelledby="officeconnect-comparison-title"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">

          {/* ───────────────── HEADER ───────────────── */}

          <div className="text-center mb-10 md:mb-14">
            <div
              className="inline-flex items-center justify-center rounded-full px-3 py-1.5 mb-4"
              style={{
                background: "#eaf4fc",
                border: "1px solid #cfe3f4",
                color: "#00579f",
              }}
            >
              <span className="text-xs font-semibold">
                Side-by-Side Comparison
              </span>
            </div>

            <h2
              id="officeconnect-comparison-title"
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              style={{
                color: "#0f172a",
                letterSpacing: "-0.025em",
                lineHeight: 1.15,
              }}
            >
              Why Choose{" "}
              <span style={{ color: "#0060b4" }}>
                OfficeConnect
              </span>
            </h2>

            <p
              className="text-base md:text-lg max-w-3xl mx-auto"
              style={{
                color: "#475569",
                lineHeight: 1.65,
              }}
            >
              See how OfficeConnect stacks up against leading
              email and collaboration platforms.
            </p>
          </div>

          {/* =====================================================
              DESKTOP TABLE
              ===================================================== */}

          <div className="hidden lg:block">
            <div
              className="overflow-hidden rounded-lg border-2"
              style={{
                borderColor: "#dbe3ec",
              }}
            >
              <div className="overflow-x-auto">
                <table
                  className="w-full border-collapse"
                  role="table"
                  aria-label="OfficeConnect platform comparison"
                >
                  <caption className="sr-only">
                    Comparison of OfficeConnect with SmarterMail,
                    Zimbra, Rediffmail Pro, Microsoft 365,
                    Google Workspace, and Zoho across key
                    capability areas.
                  </caption>

                  {/* Header */}
                  <thead>
                    <tr
                      style={{
                        background: "#0060b4",
                        color: "#ffffff",
                      }}
                    >
                      <th
                        scope="col"
                        className="py-4 px-5 text-left"
                        style={{
                          width: "16%",
                        }}
                      >
                        <span className="font-semibold">
                          Feature
                        </span>
                      </th>

                      <th
                        scope="col"
                        className="py-3 px-4 text-center"
                        style={{
                          width: "12%",
                          background: "#0060b4",
                        }}
                      >
                        <div className="flex flex-col items-center">
                          <span
                            className="inline-flex items-center justify-center rounded-md px-2.5 py-1 mb-1.5 text-[10px] font-semibold"
                            style={{
                              background: "#facc15",
                              color: "#111827",
                            }}
                          >
                            ⭐ Recommended
                          </span>

                          <span className="text-base font-semibold">
                            OfficeConnect
                          </span>
                        </div>
                      </th>

                      <th
                        scope="col"
                        className="py-4 px-3 text-center text-sm font-semibold"
                      >
                        SmarterMail
                      </th>

                      <th
                        scope="col"
                        className="py-4 px-3 text-center text-sm font-semibold"
                      >
                        Zimbra
                      </th>

                      <th
                        scope="col"
                        className="py-4 px-3 text-center text-sm font-semibold"
                      >
                        Rediffmail Pro
                      </th>

                      <th
                        scope="col"
                        className="py-4 px-3 text-center text-sm font-semibold"
                      >
                        M365 Business Basic
                      </th>

                      <th
                        scope="col"
                        className="py-4 px-3 text-center text-sm font-semibold"
                      >
                        Google WS / Starter
                      </th>

                      <th
                        scope="col"
                        className="py-4 px-3 text-center text-sm font-semibold"
                      >
                        Zoho Mail / Workplace
                      </th>
                    </tr>
                  </thead>

                  {/* Body */}
                  <tbody>
                    {comparisonData.map((row, index) => (
                      <DesktopTableRow
                        key={row.feature}
                        row={row}
                        index={index}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* =====================================================
              MOBILE / TABLET CARDS
              ===================================================== */}

          <div className="lg:hidden space-y-5">
            {comparisonData.map((row) => (
              <article
                key={row.feature}
                className="overflow-hidden rounded-xl border bg-white"
                style={{
                  borderColor: "#dbe3ec",
                  boxShadow:
                    "0 2px 8px rgba(15, 23, 42, 0.04)",
                }}
              >
                <div className="p-4 sm:p-5">

                  {/* Feature title */}
                  <h3
                    className="text-base sm:text-lg mb-4"
                    style={{
                      color: "#0f172a",
                      fontWeight: 600,
                      lineHeight: 1.35,
                    }}
                  >
                    {row.feature}
                  </h3>

                  {/* Platforms */}
                  <div className="space-y-2.5">
                    {platforms.map((platform) => (
                      <MobilePlatformRow
                        key={platform.key}
                        platform={platform}
                        value={row[platform.key]}
                      />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* =====================================================
              LEGEND
              Visible on desktop AND mobile
              ===================================================== */}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-5 px-1">

            {/* Built-in / standard */}
            <span
              className="inline-flex items-center gap-2 text-xs"
              style={{ color: "#475569" }}
            >
              <span
                className="inline-flex items-center justify-center rounded-full"
                style={{
                  width: 17,
                  height: 17,
                  background: "#64748b",
                  border: "1px solid #475569",
                }}
                aria-hidden="true"
              >
                <Check
                  style={{
                    width: 9,
                    height: 9,
                    color: "#ffffff",
                    strokeWidth: 3,
                  }}
                />
              </span>

              Built-in / standard
            </span>

            {/* Partial / add-on */}
            <span
              className="inline-flex items-center gap-2 text-xs"
              style={{ color: "#475569" }}
            >
              <span
                className="inline-flex items-center justify-center rounded-full"
                style={{
                  width: 17,
                  height: 17,
                  background: "#fffbeb",
                  border: "1px solid #fcd34d",
                }}
                aria-hidden="true"
              >
                <svg
                  width="7"
                  height="6"
                  viewBox="0 0 7 6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 0.5L6.5 5.5H0.5L3.5 0.5Z"
                    fill="#d97706"
                  />
                </svg>
              </span>

              Partial · extra license · add-on
            </span>

            {/* Not available */}
            <span
              className="inline-flex items-center gap-2 text-xs"
              style={{ color: "#475569" }}
            >
              <span
                className="inline-flex items-center justify-center rounded-full"
                style={{
                  width: 17,
                  height: 17,
                  background: "#f1f5f9",
                  border: "1px solid #94a3b8",
                }}
                aria-hidden="true"
              >
                <X
                  style={{
                    width: 9,
                    height: 9,
                    color: "#64748b",
                    strokeWidth: 2.5,
                  }}
                />
              </span>

              Not available
            </span>

          </div>

          {/* Source note */}
          <div className="mt-6 md:mt-8">
            <p
              className="text-xs leading-relaxed italic"
              style={{
                color: "#475569",
              }}
            >
              <strong>Sources:</strong> OfficeConnect product documentation,
              official vendor information, and publicly available product
              documentation. Features and capabilities are subject to change.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
// import { Check, X } from "lucide-react";

// /* ── Cell value types ── */
// interface CellData {
//   status: "yes" | "partial" | "no";
//   note?: string;
// }

// type CellValue = CellData | string;

// /* ── Compact constructors ── */
// const y = (note?: string): CellData =>
//   note !== undefined ? { status: "yes", note } : { status: "yes" };

// const p = (note?: string): CellData =>
//   note !== undefined ? { status: "partial", note } : { status: "partial" };

// const n = (note?: string): CellData =>
//   note !== undefined ? { status: "no", note } : { status: "no" };

// /* ── Row shape ── */
// interface ComparisonRow {
//   feature: string;
//   officeConnect: CellValue;
//   smarterMail: CellValue;
//   zimbra: CellValue;
//   rediffmail: CellValue;
//   m365: CellValue;
//   google: CellValue;
//   zoho: CellValue;
// }

// /* ── Platform definitions ── */
// interface Platform {
//   name: string;
//   key: keyof Omit<ComparisonRow, "feature">;
//   highlight: boolean;
// }

// const platforms: Platform[] = [
//   {
//     name: "OfficeConnect",
//     key: "officeConnect",
//     highlight: true,
//   },
//   {
//     name: "SmarterMail",
//     key: "smarterMail",
//     highlight: false,
//   },
//   {
//     name: "Zimbra",
//     key: "zimbra",
//     highlight: false,
//   },
//   {
//     name: "Rediffmail Pro",
//     key: "rediffmail",
//     highlight: false,
//   },
//   {
//     name: "M365 Business Basic",
//     key: "m365",
//     highlight: false,
//   },
//   {
//     name: "Google WS / Starter",
//     key: "google",
//     highlight: false,
//   },
//   {
//     name: "Zoho Mail / Workplace",
//     key: "zoho",
//     highlight: false,
//   },
// ];

// /* ─────────────────────────────────────────────
//    COMPARISON DATA
//    13 customer-facing comparison criteria
//    ───────────────────────────────────────────── */

// const comparisonData: ComparisonRow[] = [
//   {
//     feature: "Modern webmail UX",
//     officeConnect: y("React/Next.js shell, dark mode, mobile-aware"),
//     smarterMail: p("Angular SPA"),
//     zimbra: p("jQuery era"),
//     rediffmail: n("dated"),
//     m365: y(),
//     google: y(),
//     zoho: y(),
//   },

//   {
//     feature: "In-browser Office editor",
//     officeConnect: y(".docx / .xlsx / .pptx — no upload round-trip"),
//     smarterMail: n(),
//     zimbra: n("Briefcase dead"),
//     rediffmail: n(),
//     m365: y("Web Apps"),
//     google: y("Docs / Sheets"),
//     zoho: y("Writer / Sheet"),
//   },

//   {
//     feature: "Projects + Tasks",
//     officeConnect: y("WorkHub"),
//     smarterMail: n(),
//     zimbra: n(),
//     rediffmail: n(),
//     m365: p("Planner add-on"),
//     google: n("Tasks limited"),
//     zoho: p("Projects add-on"),
//   },

//   {
//     feature: "Workspace Home + analytics",
//     officeConnect: y("My Day · Tomorrow Note · performance dashboards"),
//     smarterMail: n(),
//     zimbra: n(),
//     rediffmail: n(),
//     m365: p("Viva"),
//     google: n(),
//     zoho: p("Zoho One only"),
//   },

//   {
//     feature: "Email → Task with reply capture",
//     officeConnect: y("T-X-XXX public IDs · inbound match"),
//     smarterMail: n(),
//     zimbra: n(),
//     rediffmail: n(),
//     m365: p("Loop preview"),
//     google: n(),
//     zoho: p("via Projects"),
//   },

//   {
//     feature: "Department / shared folders",
//     officeConnect: y("HoD-managed access + dual-attribution audit"),
//     smarterMail: n("user-only"),
//     zimbra: p("Briefcase"),
//     rediffmail: n(),
//     m365: y("SharePoint"),
//     google: y("Shared Drives"),
//     zoho: y("WorkDrive"),
//   },

//   {
//     feature: "Secure share with OTP",
//     officeConnect: y("Recipient verification by email · 60-min entry window"),
//     smarterMail: n(),
//     zimbra: n(),
//     rediffmail: n(),
//     m365: p("E3+ only"),
//     google: p("link expiry only"),
//     zoho: p("link expiry only"),
//   },

//   {
//     feature: "DRM-lite controls",
//     officeConnect: y("No-download · No-print · Single-view · view-limit"),
//     smarterMail: n(),
//     zimbra: n(),
//     rediffmail: n(),
//     m365: p("E5 / Purview"),
//     google: p("partial"),
//     zoho: p("WorkDrive"),
//   },

//   {
//     feature: "Per-file access log + IP geolocation",
//     officeConnect: y("Who · when · where · UA · 7-year retention"),
//     smarterMail: n(),
//     zimbra: p("basic"),
//     rediffmail: n(),
//     m365: p("E3+ audit"),
//     google: p("Vault paid"),
//     zoho: p("higher tiers"),
//   },

//   {
//     feature: "Modern SSO + WebAuthn + adaptive MFA",
//     officeConnect: y("Built-in OIDC SSO · risk engine on roadmap"),
//     smarterMail: n("LDAP only"),
//     zimbra: p("SAML paid"),
//     rediffmail: n(),
//     m365: y(),
//     google: y(),
//     zoho: y("Directory"),
//   },

//   {
//     feature: "Customer AD / Entra bridge",
//     officeConnect: y("3-mode"),
//     smarterMail: p("LDAP"),
//     zimbra: p("federation"),
//     rediffmail: n(),
//     m365: y("native"),
//     google: p("federation"),
//     zoho: y("federation"),
//   },

//   {
//     feature: "India data residency",
//     officeConnect: y("India-resident"),
//     smarterMail: "depends on host",
//     zimbra: "depends",
//     rediffmail: y("India"),
//     m365: p("region paid"),
//     google: p("region paid"),
//     zoho: y("India DC opt"),
//   },

//   {
//     feature: "AI assist",
//     officeConnect: y("built-in + free"),
//     smarterMail: n(),
//     zimbra: n(),
//     rediffmail: n(),
//     m365: p("Copilot paid"),
//     google: p("Gemini paid"),
//     zoho: p("Zia paid"),
//   },
// ];

// /* ─────────────────────────────────────────────
//    STATUS ICON
//    ───────────────────────────────────────────── */

// function StatusIcon({
//   status,
//   highlight = false,
// }: {
//   status: "yes" | "partial" | "no";
//   highlight?: boolean;
// }) {
//   if (status === "yes") {
//     return (
//       <span
//         className="inline-flex items-center justify-center rounded-full flex-shrink-0"
//         style={{
//           width: 20,
//           height: 20,
//           background: highlight ? "#0060b4" : "#64748b",
//           border: `1px solid ${
//             highlight ? "#004f8f" : "#475569"
//           }`,
//         }}
//         aria-hidden="true"
//       >
//         <Check
//           style={{
//             width: 12,
//             height: 12,
//             color: "#ffffff",
//             strokeWidth: 3,
//           }}
//         />
//       </span>
//     );
//   }

//   if (status === "partial") {
//     return (
//       <span
//         className="inline-flex items-center justify-center rounded-full flex-shrink-0"
//         style={{
//           width: 20,
//           height: 20,
//           background: "#fffbeb",
//           border: "1px solid #fcd34d",
//         }}
//         aria-hidden="true"
//       >
//         <svg
//           width="9"
//           height="8"
//           viewBox="0 0 9 8"
//           fill="none"
//           aria-hidden="true"
//         >
//           <path
//             d="M4.5 0.5L8.5 7.5H0.5L4.5 0.5Z"
//             fill="#d97706"
//           />
//         </svg>
//       </span>
//     );
//   }

//   return (
//     <span
//       className="inline-flex items-center justify-center rounded-full flex-shrink-0"
//       style={{
//         width: 20,
//         height: 20,
//         background: "#f1f5f9",
//         border: "1px solid #94a3b8",
//       }}
//       aria-hidden="true"
//     >
//       <X
//         style={{
//           width: 12,
//           height: 12,
//           color: "#64748b",
//           strokeWidth: 2.5,
//         }}
//       />
//     </span>
//   );
// }

// /* ─────────────────────────────────────────────
//    DESKTOP CELL
//    ───────────────────────────────────────────── */

// function DesktopCell({
//   value,
//   highlight,
// }: {
//   value: CellValue;
//   highlight: boolean;
// }) {
//   if (typeof value === "string") {
//     return (
//       <span
//         className="text-sm leading-5"
//         style={{
//           color: highlight ? "#00579f" : "#475569",
//           fontWeight: highlight ? 600 : 400,
//         }}
//       >
//         {value}
//       </span>
//     );
//   }

//   const statusLabel =
//     value.status === "yes"
//       ? "Available"
//       : value.status === "partial"
//       ? "Partial / Add-on"
//       : "Not available";

//   return (
//     <div
//       className="flex items-start justify-center gap-2"
//       role="img"
//       aria-label={
//         value.note
//           ? `${statusLabel}: ${value.note}`
//           : statusLabel
//       }
//     >
//       <StatusIcon
//         status={value.status}
//         highlight={highlight}
//       />

//       {value.note && (
//         <span
//           className="text-sm leading-5"
//           style={{
//             color: highlight ? "#00579f" : "#475569",
//             fontWeight: highlight ? 500 : 400,
//             textAlign: "left",
//             maxWidth: "155px",
//           }}
//           aria-hidden="true"
//         >
//           {value.note}
//         </span>
//       )}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────
//    MOBILE VALUE
//    ───────────────────────────────────────────── */

// function MobileValue({
//   value,
//   highlight,
// }: {
//   value: CellValue;
//   highlight: boolean;
// }) {
//   if (typeof value === "string") {
//     return (
//       <span
//         className="text-sm leading-5"
//         style={{
//           color: highlight ? "#00579f" : "#475569",
//           fontWeight: highlight ? 600 : 400,
//         }}
//       >
//         {value}
//       </span>
//     );
//   }

//   const statusLabel =
//     value.status === "yes"
//       ? "Available"
//       : value.status === "partial"
//       ? "Partial / Add-on"
//       : "Not available";

//   return (
//     <div
//       className="flex items-start gap-2 min-w-0"
//       role="img"
//       aria-label={
//         value.note
//           ? `${statusLabel}: ${value.note}`
//           : statusLabel
//       }
//     >
//       <StatusIcon
//         status={value.status}
//         highlight={highlight}
//       />

//       {value.note && (
//         <span
//           className="text-sm leading-5 min-w-0"
//           style={{
//             color: highlight ? "#00579f" : "#475569",
//             fontWeight: highlight ? 500 : 400,
//           }}
//           aria-hidden="true"
//         >
//           {value.note}
//         </span>
//       )}
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────
//    MOBILE PLATFORM ROW
//    ───────────────────────────────────────────── */

// function MobilePlatformRow({
//   platform,
//   value,
// }: {
//   platform: Platform;
//   value: CellValue;
// }) {
//   return (
//     <div
//       className="rounded-lg p-3"
//       style={{
//         background: platform.highlight
//           ? "#eef6fd"
//           : "#ffffff",
//         border: platform.highlight
//           ? "1px solid #c8dff2"
//           : "1px solid #e2e8f0",
//       }}
//     >
//       <div className="flex items-start gap-3 min-w-0">
//         <div className="flex-1 min-w-0">
//           <div
//             className="text-xs mb-1.5"
//             style={{
//               color: platform.highlight
//                 ? "#00579f"
//                 : "#64748b",
//               fontWeight: 700,
//             }}
//           >
//             {platform.name}
//           </div>

//           <div className="min-w-0">
//             <MobileValue
//               value={value}
//               highlight={platform.highlight}
//             />
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ─────────────────────────────────────────────
//    DESKTOP ROW
//    ───────────────────────────────────────────── */

// function DesktopTableRow({
//   row,
//   index,
// }: {
//   row: ComparisonRow;
//   index: number;
// }) {
//   const values: Record<
//     keyof Omit<ComparisonRow, "feature">,
//     CellValue
//   > = {
//     officeConnect: row.officeConnect,
//     smarterMail: row.smarterMail,
//     zimbra: row.zimbra,
//     rediffmail: row.rediffmail,
//     m365: row.m365,
//     google: row.google,
//     zoho: row.zoho,
//   };

//   return (
//     <tr
//       style={{
//         borderTop: "1px solid #cbd5e1",
//         background:
//           index % 2 === 0 ? "#ffffff" : "#f8fafc",
//       }}
//     >
//       {/* Feature */}
//       <td
//         className="px-5 py-4 align-middle"
//         style={{
//           background:
//             index % 2 === 0 ? "#ffffff" : "#f8fafc",
//           borderRight: "1px solid #cbd5e1",
//         }}
//       >
//         <span
//           className="text-sm leading-5"
//           style={{
//             color: "#172033",
//             fontWeight: 600,
//           }}
//         >
//           {row.feature}
//         </span>
//       </td>

//       {/* Platforms */}
//       {platforms.map((platform) => (
//         <td
//           key={platform.key}
//           className="px-3 py-4 align-middle text-center"
//           style={{
//             background: platform.highlight
//               ? "#eaf4fc"
//               : index % 2 === 0
//               ? "#ffffff"
//               : "#f8fafc",
//             borderLeft: platform.highlight
//               ? "1px solid #bfd8ed"
//               : "1px solid #cbd5e1",
//             borderRight: platform.highlight
//               ? "1px solid #bfd8ed"
//               : "none",
//           }}
//         >
//           <DesktopCell
//             value={values[platform.key]}
//             highlight={platform.highlight}
//           />
//         </td>
//       ))}
//     </tr>
//   );
// }

// /* ─────────────────────────────────────────────
//    MAIN COMPONENT
//    ───────────────────────────────────────────── */

// export function OfficeConnectComparison() {
//   return (
//     <section
//       id="comparison"
//       className="py-16 md:py-20 bg-gradient-to-b from-white via-gray-50 to-white"
//       aria-labelledby="officeconnect-comparison-title"
//     >
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="max-w-7xl mx-auto">

//           {/* ───────────────── HEADER ───────────────── */}

//           <div className="text-center mb-10 md:mb-14">
//             <div
//               className="inline-flex items-center justify-center rounded-full px-3 py-1.5 mb-4"
//               style={{
//                 background: "#eaf4fc",
//                 border: "1px solid #cfe3f4",
//                 color: "#00579f",
//               }}
//             >
//               <span className="text-xs font-semibold">
//                 Side-by-Side Comparison
//               </span>
//             </div>

//             <h2
//               id="officeconnect-comparison-title"
//               className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
//               style={{
//                 color: "#0f172a",
//                 letterSpacing: "-0.025em",
//                 lineHeight: 1.15,
//               }}
//             >
//               Why Choose{" "}
//               <span style={{ color: "#0060b4" }}>
//                 OfficeConnect
//               </span>
//             </h2>

//             <p
//               className="text-base md:text-lg max-w-3xl mx-auto"
//               style={{
//                 color: "#475569",
//                 lineHeight: 1.65,
//               }}
//             >
//               See how OfficeConnect stacks up against leading
//               email and collaboration platforms.
//             </p>
//           </div>

//           {/* =====================================================
//               DESKTOP TABLE
//               ===================================================== */}

//           <div className="hidden lg:block">
//             <div
//               className="overflow-hidden rounded-lg border-2"
//               style={{
//                 borderColor: "#dbe3ec",
//               }}
//             >
//               <div className="overflow-x-auto">
//                 <table
//                   className="w-full border-collapse"
//                   role="table"
//                   aria-label="OfficeConnect platform comparison"
//                 >
//                   <caption className="sr-only">
//                     Comparison of OfficeConnect with SmarterMail,
//                     Zimbra, Rediffmail Pro, Microsoft 365,
//                     Google Workspace, and Zoho across key
//                     capability areas.
//                   </caption>

//                   {/* Header */}
//                   <thead>
//                     <tr
//                       style={{
//                         background: "#0060b4",
//                         color: "#ffffff",
//                       }}
//                     >
//                       <th
//                         scope="col"
//                         className="py-4 px-5 text-left"
//                         style={{
//                           width: "16%",
//                         }}
//                       >
//                         <span className="font-semibold">
//                           Feature
//                         </span>
//                       </th>

//                       <th
//                         scope="col"
//                         className="py-3 px-4 text-center"
//                         style={{
//                           width: "12%",
//                           background: "#0060b4",
//                         }}
//                       >
//                         <div className="flex flex-col items-center">
//                           <span
//                             className="inline-flex items-center justify-center rounded-md px-2.5 py-1 mb-1.5 text-[10px] font-semibold"
//                             style={{
//                               background: "#facc15",
//                               color: "#111827",
//                             }}
//                           >
//                             ⭐ Recommended
//                           </span>

//                           <span className="text-base font-semibold">
//                             OfficeConnect
//                           </span>
//                         </div>
//                       </th>

//                       <th
//                         scope="col"
//                         className="py-4 px-3 text-center text-sm font-semibold"
//                       >
//                         SmarterMail
//                       </th>

//                       <th
//                         scope="col"
//                         className="py-4 px-3 text-center text-sm font-semibold"
//                       >
//                         Zimbra
//                       </th>

//                       <th
//                         scope="col"
//                         className="py-4 px-3 text-center text-sm font-semibold"
//                       >
//                         Rediffmail Pro
//                       </th>

//                       <th
//                         scope="col"
//                         className="py-4 px-3 text-center text-sm font-semibold"
//                       >
//                         M365 Business Basic
//                       </th>

//                       <th
//                         scope="col"
//                         className="py-4 px-3 text-center text-sm font-semibold"
//                       >
//                         Google WS / Starter
//                       </th>

//                       <th
//                         scope="col"
//                         className="py-4 px-3 text-center text-sm font-semibold"
//                       >
//                         Zoho Mail / Workplace
//                       </th>
//                     </tr>
//                   </thead>

//                   {/* Body */}
//                   <tbody>
//                     {comparisonData.map((row, index) => (
//                       <DesktopTableRow
//                         key={row.feature}
//                         row={row}
//                         index={index}
//                       />
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             </div>

//             {/* Legend */}
//             <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-5">
//               <span
//                 className="inline-flex items-center gap-2 text-xs"
//                 style={{ color: "#475569" }}
//               >
//                 <span
//                   className="inline-flex items-center justify-center rounded-full"
//                   style={{
//                     width: 17,
//                     height: 17,
//                     background: "#64748b",
//                     border: "1px solid #475569",
//                   }}
//                   aria-hidden="true"
//                 >
//                   <Check
//                     style={{
//                       width: 9,
//                       height: 9,
//                       color: "#ffffff",
//                       strokeWidth: 3,
//                     }}
//                   />
//                 </span>
//                 Built-in / standard
//               </span>

//               <span
//                 className="inline-flex items-center gap-2 text-xs"
//                 style={{ color: "#475569" }}
//               >
//                 <span
//                   className="inline-flex items-center justify-center rounded-full"
//                   style={{
//                     width: 17,
//                     height: 17,
//                     background: "#fffbeb",
//                     border: "1px solid #fcd34d",
//                   }}
//                   aria-hidden="true"
//                 >
//                   <svg
//                     width="7"
//                     height="6"
//                     viewBox="0 0 7 6"
//                     fill="none"
//                     aria-hidden="true"
//                   >
//                     <path
//                       d="M3.5 0.5L6.5 5.5H0.5L3.5 0.5Z"
//                       fill="#d97706"
//                     />
//                   </svg>
//                 </span>
//                 Partial · extra license · add-on
//               </span>

//               <span
//                 className="inline-flex items-center gap-2 text-xs"
//                 style={{ color: "#475569" }}
//               >
//                 <span
//                   className="inline-flex items-center justify-center rounded-full"
//                   style={{
//                     width: 17,
//                     height: 17,
//                     background: "#f1f5f9",
//                     border: "1px solid #94a3b8",
//                   }}
//                   aria-hidden="true"
//                 >
//                   <X
//                     style={{
//                       width: 9,
//                       height: 9,
//                       color: "#64748b",
//                       strokeWidth: 2.5,
//                     }}
//                   />
//                 </span>
//                 Not available
//               </span>
//             </div>
//           </div>

//           {/* =====================================================
//               MOBILE / TABLET CARDS
//               ===================================================== */}

//           <div className="lg:hidden space-y-5">
//             {comparisonData.map((row) => (
//               <article
//                 key={row.feature}
//                 className="overflow-hidden rounded-xl border bg-white"
//                 style={{
//                   borderColor: "#dbe3ec",
//                   boxShadow:
//                     "0 2px 8px rgba(15, 23, 42, 0.04)",
//                 }}
//               >
//                 <div className="p-4 sm:p-5">

//                   {/* Feature title */}
//                   <h3
//                     className="text-base sm:text-lg mb-4"
//                     style={{
//                       color: "#0f172a",
//                       fontWeight: 600,
//                       lineHeight: 1.35,
//                     }}
//                   >
//                     {row.feature}
//                   </h3>

//                   {/* OfficeConnect first */}
//                   <div className="space-y-2.5">
//                     {platforms.map((platform) => (
//                       <MobilePlatformRow
//                         key={platform.key}
//                         platform={platform}
//                         value={row[platform.key]}
//                       />
//                     ))}
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>

//           {/* Source note */}
//           <div className="mt-6 md:mt-8">
//             <p
//               className="text-xs leading-relaxed italic"
//               style={{
//                 color: "#475569",
//               }}
//             >
//               <strong>Sources:</strong> OfficeConnect product documentation,
//               official vendor information, and publicly available product
//               documentation. Features and capabilities are subject to change.
//             </p>
//           </div>

//         </div>
//       </div>
//     </section>
//   );
// }