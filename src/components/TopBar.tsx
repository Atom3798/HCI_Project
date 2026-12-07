import { at } from "./at";

export default function TopBar({ title }: { title: string }) {
  return (
    <>
      <div className="topbar" style={at(0, 0, 252, 31)} />
      <div className="topbar-line" style={at(0, 31, 252, 3)} />
      <h1 className="topbar-title" style={at(0, 8, 252, 16)}>
        {title}
      </h1>
    </>
  );
}
