import { demo } from "./demo";
import React, { useState } from "react";
import { Icon, SearchBar, Notice } from "./Shared";
import { api } from "./api";

export function NavigationForm({ routes, target = "" }) {
  const starts = [...new Set(routes.map((r) => r.startingLocation))].sort();
  const initial =
    routes.find(
      (r) => r.destination === target && r.startingLocation === "Main entrance",
    ) || routes.find((r) => r.destination === target);
  const [start, setStart] = useState(
    initial?.startingLocation ||
      (starts.includes("Main entrance") ? "Main entrance" : starts[0] || ""),
  );
  const [end, setEnd] = useState(initial?.destination || "");
  const [route, show] = useState(null);
  const choices = routes
    .filter((r) => r.startingLocation === start)
    .sort((a, b) => a.destination.localeCompare(b.destination));
  return (
    <form
      className="panel route"
      onSubmit={(e) => {
        e.preventDefault();
        show(choices.find((r) => r.destination === end));
      }}
    >
      <h2>
        <Icon name="routes" />
        Find your way
      </h2>
      {!starts.length ? (
        <p>No routes available. Please ask at reception.</p>
      ) : (
        <>
          {target && !initial && (
            <p>No saved route to {target}. Please ask at reception.</p>
          )}
          <label>
            Starting location
            <select
              required
              value={start}
              onChange={(e) => {
                setStart(e.target.value);
                setEnd("");
                show(null);
              }}
            >
              {starts.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Destination
            <select
              required
              value={end}
              onChange={(e) => {
                setEnd(e.target.value);
                show(null);
              }}
            >
              <option value="">Choose a destination</option>
              {choices.map((r) => (
                <option key={r.id}>{r.destination}</option>
              ))}
            </select>
          </label>
          <button>
            Get directions <Icon name="arrow" />
          </button>
          {route && (
            <div aria-live="polite">
              <h3>
                {start} → {end}
              </h3>
              <ol>
                {route.directions.split(/\n+/).map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            </div>
          )}
        </>
      )}
    </form>
  );
}
const services = {
  departments: ["Departments", "Explore floors and rooms"],
  doctors: ["Find a doctor", "Check clinic timings"],
  information: ["Visitor information", "Plan your visit"],
  faqs: ["FAQ assistant", "Ask about services"],
  feedback: ["Leave feedback", "Tell us how we did"],
};
export function Home({ data }) {
  return (
    <>
      <section className="hero">
        <div className="welcome">
          <span className="eyebrow">Welcome to Willow Park Hospital</span>
          <h1>
            Every visit,
            <br />
            <em>made simpler.</em>
          </h1>
          <p>
            Find your doctor, check visiting hours and get step-by-step
            directions around the hospital.
          </p>
          <a className="lightBtn" href="#doctors">
            <Icon name="doctors" /> Find a doctor
          </a>
        </div>
        <NavigationForm routes={data.routes} />
      </section>
      <h2 className="section">Quick access</h2>
      <div className={demo ? "quick preview" : "quick"}>
        {Object.entries(services).filter(([k]) => !demo || k !== "feedback").map(([key, [title, desc]]) => (
          <a className="panel" key={key} href={"#" + key}>
            <span className="tile">
              <Icon name={key} />
            </span>
            <Icon name="arrow" />
            <h3>{title}</h3>
            <small>{desc}</small>
          </a>
        ))}
      </div>
      <div className="strip">
        {data.information
          .filter((r) =>
            ["Visiting hours", "Help desk", "Emergency help desk"].includes(
              r.title,
            ),
          )
          .map((r) => (
            <article key={r.id}>
              <h3>{r.title}</h3>
              <small>{r.description}</small>
            </article>
          ))}
      </div>
    </>
  );
}
function DirectionsLink({ name }) {
  return (
    <a className="link" href={"#routes/" + encodeURIComponent(name)}>
      <Icon name="routes" />
      Directions
    </a>
  );
}
export function DepartmentCard({ item }) {
  return (
    <article className="panel card">
      <span className="tile">
        <Icon name="departments" />
      </span>
      <h2>{item.name}</h2>
      <p>{item.description}</p>
      <strong>
        {item.floorNumber === "Ground"
          ? "Ground floor"
          : "Floor " + item.floorNumber}{" "}
        · Room {item.roomNumber}
      </strong>
      <DirectionsLink name={item.name} />
    </article>
  );
}
export function DoctorCard({ item, department }) {
  return (
    <article className="panel card">
      <span className="avatar">
        {item.name
          .replace(/^Dr\.? /i, "")
          .split(/\s+/)
          .map((w) => w[0])
          .slice(0, 2)
          .join("")}
      </span>
      <h2>{item.name}</h2>
      <p>{item.specialization}</p>
      <strong>
        {department} · Room {item.roomNumber}
      </strong>
      <p className="line">
        <Icon name="clock" />
        {item.availability}
      </p>
      <DirectionsLink name={department} />
    </article>
  );
}
export function Directory({ data, kind }) {
  const [query, setQuery] = useState(""),
    [filter, setFilter] = useState("");
  const doctors = kind === "doctors";
  const dept = (id) => data.departments.find((d) => d.id === id)?.name;
  const items = data[kind].filter(
    (i) =>
      (!filter || i.departmentId === Number(filter)) &&
      [
        i.name,
        i.specialization,
        dept(i.departmentId),
        i.description,
        i.roomNumber,
        i.title,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="tools">
        <SearchBar
          label={
            doctors
              ? "Search by name or speciality"
              : kind === "departments"
                ? "Search departments"
                : "Search visitor information"
          }
          value={query}
          onChange={setQuery}
        />
        {doctors && (
          <select
            aria-label="Filter by department"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All departments</option>
            {data.departments.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        )}
      </div>
      {!items.length && <p>No results found.</p>}
      <div className="grid">
        {items.map((i) =>
          doctors ? (
            <DoctorCard key={i.id} item={i} department={dept(i.departmentId)} />
          ) : kind === "departments" ? (
            <DepartmentCard key={i.id} item={i} />
          ) : (
            <article key={i.id} className="panel">
              <h2>{i.title}</h2>
              <p>{i.description}</p>
            </article>
          ),
        )}
      </div>
    </>
  );
}
export function FAQAssistant({ faqs }) {
  const [messages, setMessages] = useState([]),
    [input, set] = useState(""),
    [busy, wait] = useState(false);
  async function ask(q) {
    if (busy || !q.trim()) return;
    wait(true);
    set("");
    let reply;
    try {
      reply = (await api("faqs/ask", "POST", { question: q })).answer;
    } catch (e) {
      reply = e.message;
    }
    setMessages((old) => [...old, { q, reply }]);
    wait(false);
  }
  return (
    <div className="panel narrow">
      <h2>How can we help?</h2>
      <p>
        Ask about hospital services. Answers use saved keywords. Please leave
        out personal and medical details.
      </p>
      <div className="chips">
        {faqs.map((f) => (
          <button
            className="outline"
            key={f.id}
            disabled={busy}
            onClick={() => ask(f.question)}
          >
            {f.question}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {messages.map((m, i) => (
          <div key={i}>
            <p className="bubble mine">{m.q}</p>
            <p className="bubble">{m.reply}</p>
          </div>
        ))}
      </div>
      <form
        className="tools"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <input
          required
          maxLength={300}
          aria-label="Question"
          value={input}
          placeholder="Type a question…"
          onChange={(e) => set(e.target.value)}
        />
        <button disabled={busy || !input.trim()}>Send</button>
      </form>
    </div>
  );
}
export function FeedbackForm() {
  const [status, set] = useState(""),
    [error, fail] = useState("");
  async function send(e) {
    e.preventDefault();
    const form = e.target,
      body = Object.fromEntries(new FormData(form));
    body.rating = Number(body.rating);
    set("Sending…");
    fail("");
    try {
      await api("feedback", "POST", body);
      form.reset();
      set("Thank you! Your feedback has been saved.");
    } catch (e) {
      fail(e.message);
      set("");
    }
  }
  return (
    <form className="panel narrow" onSubmit={send} onChange={() => set("")}>
      <h2>How was your visit?</h2>
      <p>
        Share feedback about visitor services only. Leave out medical
        information and contact details.
      </p>
      <label>
        First name or nickname
        <input name="visitorName" maxLength={80} required />
      </label>
      <label>
        Rating
        <select name="rating" required defaultValue="">
          <option value="">Select a rating</option>
          {["Poor", "Fair", "Good", "Very good", "Excellent"].map((r, i) => (
            <option key={r} value={i + 1}>
              {i + 1} — {r}
            </option>
          ))}
        </select>
      </label>
      <label>
        Feedback
        <textarea required name="message" maxLength={1000} />
      </label>
      <button disabled={status === "Sending…"}>Submit feedback</button>
      <p role="status">{status}</p>
      <Notice error={error} />
    </form>
  );
}
