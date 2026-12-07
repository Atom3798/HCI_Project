import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setMethod } from "../auth";
import BackButton from "../components/BackButton";
import Icon from "../components/Icon";
import Row from "../components/Row";
import TopBar from "../components/TopBar";
import { at } from "../components/at";
import { SLIDE } from "../components/transition";
import { methods, type MethodInfo } from "../data/methods";
import { getSettings } from "../settings";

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

  // The student's default method comes first; the rest keep their order.
  const [defaultMethod] = useState(() => getSettings().defaultMethod);
  const ordered = [
    ...methods.filter((m) => m.method === defaultMethod),
    ...methods.filter((m) => m.method !== defaultMethod),
  ];

  function choose({ method, to }: MethodInfo) {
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
          Choose your preferred MFA option:
        </h2>
        <button type="button" className="help" style={at(208, 62, 28, 28)} onClick={openFaq} aria-label="Info and FAQ">
          ?
        </button>

        {ordered.slice(0, 2).map((row, i) => (
          <Row
            key={row.method}
            variant="large"
            y={96 + i * 54}
            label={row.label}
            note={row.method === defaultMethod ? "Your default" : undefined}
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
          {ordered.slice(2).map((row, i) => (
            <Row
              key={row.method}
              variant="small"
              y={242 + i * 33}
              label={row.label}
              icon={row.icon}
              onClick={() => choose(row)}
            />
          ))}
          <button
            type="button"
            className="recover-link"
            style={at(46, 374, 160, 24)}
            onClick={() => navigate("/recover")}
          >
            Can’t use any of these?
          </button>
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
          <button type="button" className="faq-close" style={at(185, 6, 26, 26)} onClick={closeFaq} aria-label="Close">
            X
          </button>
        </div>
      </div>
    </div>
  );
}
