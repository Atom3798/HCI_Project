import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setMethod, type Method } from "../auth";
import BackButton from "../components/BackButton";
import Icon, { type IconName } from "../components/Icon";
import Row from "../components/Row";
import TopBar from "../components/TopBar";
import { at } from "../components/at";
import { SLIDE } from "../components/transition";

type MethodRow = { y: number; label: string; icon: IconName; method: Method; to: string };

const mainRows: MethodRow[] = [
  { y: 96, label: "Push notification", icon: "bell", method: "push", to: "/verify/push" },
  { y: 150, label: "Text message (SMS)", icon: "message", method: "sms", to: "/verify/sms" },
];

const moreRows: MethodRow[] = [
  { y: 250, label: "Authenticator app code", icon: "shield-check", method: "authenticator", to: "/verify/code" },
  { y: 286, label: "Email code", icon: "mail", method: "email", to: "/verify/code" },
  { y: 322, label: "Security key", icon: "key", method: "security-key", to: "/verify/key" },
  { y: 358, label: "Backup code", icon: "hash", method: "backup", to: "/verify/code" },
];

const faq = [
  [
    "What is MFA?",
    "A second check after your password. Even if someone steals your password, they can’t sign in without your phone.",
  ],
  ["What if I lose my phone?", "Use a backup code, then contact SFSU ITS to reset your methods."],
  ["I got a request I didn’t make.", "Tap Deny. Someone may know your password, so change it right away."],
  ["Which apps does it cover?", "Canvas, Outlook, Gateway, Student Center, Zoom and the Library."],
];

export default function Verify() {
  const navigate = useNavigate();
  const [expanded, setExpanded] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);

  function choose({ method, to }: MethodRow) {
    setMethod(method);
    navigate(to, method === "push" ? SLIDE : undefined);
  }

  // The FAQ always sits on top of the collapsed list, and closing it leaves it collapsed.
  function openFaq() {
    setExpanded(false);
    setFaqOpen(true);
  }

  const closeFaq = () => setFaqOpen(false);

  return (
    <div className="screen verify">
      <div inert={faqOpen}>
        <TopBar title="Verify it’s you" />
        <BackButton onClick={() => navigate("/")} />
        <h2 className="heading" style={at(17, 43, 217, 38)}>
          Choose Your Preferred MFA Option:
        </h2>
        <button type="button" className="help" style={at(214, 71, 20, 20)} onClick={openFaq} aria-label="Info and FAQ">
          ?
        </button>

        {mainRows.map((row) => (
          <Row
            key={row.method}
            variant="large"
            y={row.y}
            label={row.label}
            icon={row.icon}
            onClick={() => choose(row)}
          />
        ))}

        <button
          type="button"
          className="toggle"
          style={at(111, 204, 30, 30)}
          onClick={() => setExpanded(!expanded)}
          aria-label="More options"
          aria-expanded={expanded}
        >
          <Icon name="chevron-down" strokeWidth={2.4} style={at(7, 7, 16, 16)} className={expanded ? "faded" : ""} />
          <Icon name="chevron-up" strokeWidth={2.4} style={at(7, 7, 16, 16)} className={expanded ? "" : "faded"} />
        </button>
        <div className={`toggle-caption ${expanded ? "faded" : ""}`} style={at(0, 237, 252, 14)} aria-hidden="true">
          More options
        </div>

        <div className={`more-rows ${expanded ? "" : "collapsed"}`} inert={!expanded}>
          {moreRows.map((row) => (
            <Row
              key={row.method}
              variant="small"
              y={row.y}
              label={row.label}
              icon={row.icon}
              onClick={() => choose(row)}
            />
          ))}
        </div>
      </div>

      <div className={`faq ${faqOpen ? "open" : ""}`} inert={!faqOpen}>
        <div className="faq-backdrop" style={at(0, 0, 252, 405)} onClick={closeFaq} />
        <div className="faq-card" style={at(21, 67, 217, 289)} role="dialog" aria-label="Info & FAQ about MFA">
          <div className="faq-text" style={at(10, 6, 197)}>
            <h2>Info &amp; FAQ about MFA</h2>
            {faq.map(([question, answer]) => (
              <div className="faq-item" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
          <button type="button" className="faq-close" style={at(193, 6, 20, 20)} onClick={closeFaq} aria-label="Close">
            X
          </button>
        </div>
      </div>
    </div>
  );
}
