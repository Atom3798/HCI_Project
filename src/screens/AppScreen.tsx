import type { ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import BackButton from "../components/BackButton";
import Icon from "../components/Icon";
import TopBar from "../components/TopBar";
import { at, atRight } from "../components/at";
import { apps, courses, emails, loans, meetings, quickLinks, studentInfo, type AppSlug } from "../data/apps";

function SectionHeading({ y = 210, children }: { y?: number; children: string }) {
  return (
    <h3 className="section-heading" style={at(16, y)}>
      {children}
    </h3>
  );
}

// Positions inside a card are offsets from the card's top-left corner.
const content: Record<AppSlug, ReactNode> = {
  canvas: (
    <>
      <SectionHeading>Your courses</SectionHeading>
      {courses.map((c) => (
        <div key={c.title} className="card" style={at(16, c.y, 220, 44)}>
          <div className="stripe" style={{ ...at(0, 0, 5, 44), background: c.stripe }} />
          <div className="item-title" style={at(14, 8)}>{c.title}</div>
          <div className="item-sub" style={at(14, 25)}>{c.subtitle}</div>
        </div>
      ))}
    </>
  ),
  outlook: (
    <>
      <SectionHeading>Inbox</SectionHeading>
      {emails.map((e) => (
        <div key={e.sender} className="card" style={at(16, e.y, 220, 44)}>
          <div className="unread" style={at(8, e.dotY, 6, 6)} />
          <div className="item-title" style={{ ...at(20, 7), fontWeight: e.weight }}>{e.sender}</div>
          <div className="item-sub" style={at(20, 24)}>{e.subject}</div>
          <div className="item-sub" style={atRight(12, 9)}>{e.time}</div>
        </div>
      ))}
    </>
  ),
  gateway: (
    <>
      <SectionHeading>Quick links</SectionHeading>
      {quickLinks.map((q) => (
        <div key={q.title} className="card" style={at(q.x, q.y, 107, 54)}>
          <div className="tile-accent" style={at(9, 10, 4, 14)} />
          <div className="tile-title" style={at(17, 10)}>{q.title}</div>
          <div className="item-sub" style={at(9, 32)}>{q.subtitle}</div>
        </div>
      ))}
      <div className="item-sub announcement" style={at(16, 358, 220)}>Announcement: Spring registration opens Nov 18.</div>
    </>
  ),
  "student-center": (
    <>
      <SectionHeading>Spring 2027</SectionHeading>
      {studentInfo.map((s) => (
        <div key={s.label} className="card" style={at(16, s.y, 220, 32)}>
          <div className="info-label" style={at(12, 10, s.labelWidth)}>{s.label}</div>
          <div className={`info-value ${s.positive ? "positive" : ""}`} style={atRight(12, 10)}>{s.value}</div>
        </div>
      ))}
    </>
  ),
  zoom: (
    <>
      <SectionHeading>Upcoming meetings</SectionHeading>
      {meetings.map((m) => (
        <div key={m.title} className="card" style={at(16, m.y, 220, 44)}>
          <div className="item-title" style={at(12, 8)}>{m.title}</div>
          <div className="item-sub" style={at(12, 25)}>{m.time}</div>
          {m.join && <div className="join" style={at(160, 11, 48, 22)}>Join</div>}
        </div>
      ))}
    </>
  ),
  library: (
    <>
      <label className="search" style={at(16, 210, 220, 30)}>
        <input
          style={at(12, 9, 196, 13)}
          type="text"
          autoComplete="off"
          placeholder="Search J. Paul Leonard Library"
          aria-label="Search J. Paul Leonard Library"
        />
      </label>
      <SectionHeading y={252}>Checked out</SectionHeading>
      {loans.map((l) => (
        <div key={l.title} className="card" style={at(16, l.y, 220, 38)}>
          <div className="info-label" style={at(12, 13, l.titleWidth)}>{l.title}</div>
          <div className="item-sub" style={atRight(12, 14)}>{l.due}</div>
        </div>
      ))}
      <div className="booking" style={at(16, 362)}>Study room 245 booked · Fri 3–5 PM</div>
    </>
  ),
};

export default function AppScreen() {
  const navigate = useNavigate();
  const { slug } = useParams();
  const app = apps.find((a) => a.slug === slug);
  if (!app) return null; // Guard already redirects unknown slugs.

  return (
    <div className="screen app">
      <TopBar title={app.name} />
      <BackButton label="Apps" onClick={() => navigate("/apps")} />
      {/* 64×64 circle at 94,62 plus its 2px outside stroke */}
      <div className="badge" style={at(92, 60, 68, 68)} />
      <Icon name={app.icon} strokeWidth={2} style={at(112, 80, 28, 28)} />
      <h2 className="app-name" style={at(0, 140, 252, 22)}>
        {app.name}
      </h2>
      <div className="status-pill" style={at(26, 172, 200, 26)}>
        {"✓  Signed in with SF State 2FA"}
      </div>
      {content[app.slug]}
    </div>
  );
}
