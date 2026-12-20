import React, { useState, useEffect } from "react";
import { api } from "./api";
import { sections, SearchBar, Notice, Icon } from "./Shared";

// A single editor handles the five tables. Each field maps to a Java property.
const forms = {
  departments: { name: 100, description: 500, floorNumber: 20, roomNumber: 20 },
  doctors: {
    name: 100,
    specialization: 100,
    departmentId: 0,
    roomNumber: 20,
    availability: 150,
  },
  routes: { startingLocation: 100, destination: 100, directions: 1500 },
  information: { title: 100, description: 1000 },
  faqs: { question: 250, keywords: 500, answer: 1000 },
  feedback: { visitorName: 80, rating: 1, message: 1000, createdAt: 0 },
};
const label = (k) =>
  k === "departmentId"
    ? "Department"
    : k[0].toUpperCase() +
      k.slice(1).replace(/[A-Z]/g, (c) => " " + c.toLowerCase());
function Login({ onLogin, reason }) {
  const [error, set] = useState(reason),
    [busy, wait] = useState(false);
  async function submit(e) {
    e.preventDefault();
    wait(true);
    try {
      await api(
        "auth/login",
        "POST",
        Object.fromEntries(new FormData(e.target)),
      );
      onLogin();
    } catch (err) {
      set(err.message);
      wait(false);
    }
  }
  return (
    <form className="panel narrow" onSubmit={submit}>
      <h2>Administrator sign in</h2>
      <label>
        Username
        <input
          name="username"
          autoComplete="username"
          maxLength={80}
          required
        />
      </label>
      <label>
        Password
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          maxLength={128}
          required
        />
      </label>
      <Notice error={error} />
      <button disabled={busy}>Sign in</button>
    </form>
  );
}
function Editor({ kind, item, departments, save, cancel, busy }) {
  return (
    <form
      className="editor"
      onSubmit={(e) => {
        e.preventDefault();
        const body = Object.fromEntries(new FormData(e.target));
        if (kind === "doctors") body.departmentId = Number(body.departmentId);
        save(item.id ? "PUT" : "POST", item.id, body);
      }}
    >
      <h3>{item.id ? "Edit record" : "New record"}</h3>
      {Object.entries(forms[kind]).map(([key, max]) => {
        const props = {
          name: key,
          defaultValue: item[key] ?? "",
          required: true,
          maxLength: max || undefined,
        };
        return (
          <label key={key}>
            {label(key)}
            {key === "keywords" && " (comma separated)"}
            {key === "directions" && " (one step per line)"}
            {key === "departmentId" ? (
              <select {...props}>
                <option value="">Choose a department</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            ) : max >= 500 ? (
              <textarea {...props} />
            ) : (
              <input {...props} />
            )}
          </label>
        );
      })}
      <div className="line">
        <button disabled={busy}>Save</button>
        <button
          disabled={busy}
          type="button"
          className="outline"
          onClick={cancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
export function AdminDashboard({ data, refresh }) {
  const [signed, setSigned] = useState(null),
    [kind, choose] = useState("departments"),
    [counts, setCounts] = useState({}),
    [feedback, messages] = useState([]),
    [item, edit] = useState(null),
    [query, search] = useState(""),
    [error, fail] = useState(""),
    [busy, wait] = useState(false),
    [status, notify] = useState("");
  function handle(err) {
    if (err.status === 401) {
      setSigned(false);
      messages([]);
      edit(null);
    }
    fail(err.message);
  }
  async function update() {
    const [totals, entries] = await Promise.all([
      api("admin/counts"),
      api("admin/feedback"),
      refresh(),
    ]);
    setCounts(totals);
    messages(entries);
  }
  useEffect(() => {
    api("auth/session")
      .then(setSigned)
      .catch((e) => {
        setSigned(false);
        fail(e.message);
      });
  }, []);
  useEffect(() => {
    if (signed) update().catch(handle);
  }, [signed]);
  async function save(method, id, body) {
    if (
      method === "DELETE" &&
      !window.confirm("Delete this record permanently?")
    )
      return;
    wait(true);
    fail("");
    notify("");
    try {
      await api("admin/" + kind + (id ? "/" + id : ""), method, body);
      edit(null);
      search("");
      notify(method === "DELETE" ? "Record deleted." : "Changes saved.");
      await update();
    } catch (e) {
      handle(e);
    } finally {
      wait(false);
    }
  }
  if (signed === null) return <p>Checking session…</p>;
  if (!signed)
    return (
      <Login
        reason={error}
        onLogin={() => {
          fail("");
          setSigned(true);
        }}
      />
    );
  const readonly = kind === "feedback",
    keys = Object.keys(forms[kind]);
  const display = (r, k) =>
    k === "departmentId"
      ? data.departments.find((d) => d.id === r[k])?.name
      : k === "createdAt"
        ? new Date(r[k]).toLocaleString()
        : r[k];
  const rows = (readonly ? feedback : data[kind]).filter((r) =>
    keys
      .map((k) => display(r, k))
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="bar">
        <h2>Dashboard</h2>
        <button
          className="outline"
          onClick={async () => {
            try {
              await api("auth/logout", "POST");
              location.replace(location.pathname + "#home");
              location.reload();
            } catch (e) {
              handle(e);
            }
          }}
        >
          Sign out
        </button>
      </div>
      <div className="grid counts">
        {["departments", "doctors", "feedback"].map((k) => (
          <div key={k} className="panel line">
            <Icon name={k} />
            {sections[k]} <b>{counts[k] ?? "…"}</b>
          </div>
        ))}
      </div>
      <div className="dashboard">
        <aside>
          {Object.keys(forms).map((k) => (
            <button
              disabled={busy}
              className={kind === k ? "" : "outline"}
              key={k}
              onClick={() => {
                choose(k);
                edit(null);
                search("");
                fail("");
                notify("");
              }}
            >
              {sections[k]}
            </button>
          ))}
        </aside>
        <section className="panel">
          <h2>{sections[kind]}</h2>
          {item ? (
            <Editor
              kind={kind}
              item={item}
              departments={data.departments}
              save={save}
              busy={busy}
              cancel={() => {
                edit(null);
                fail("");
              }}
            />
          ) : (
            <div className="tools">
              <SearchBar
                label={"Search " + sections[kind].toLowerCase()}
                value={query}
                onChange={search}
              />
              {!readonly && (
                <button
                  disabled={busy}
                  onClick={() => {
                    edit({});
                    notify("");
                    fail("");
                  }}
                >
                  Add new
                </button>
              )}
              <button
                className="outline"
                onClick={() => {
                  fail("");
                  notify("");
                  update().catch(handle);
                }}
              >
                Refresh
              </button>
            </div>
          )}
          <Notice error={error} />
          <div role="status">{status}</div>
          {!item && (
            <div className="scroll">
              <table>
                <thead>
                  <tr>
                    {keys.map((k) => (
                      <th key={k}>{label(k)}</th>
                    ))}
                    {!readonly && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id}>
                      {keys.map((k) => (
                        <td key={k}>{display(r, k)}</td>
                      ))}
                      {!readonly && (
                        <td>
                          <button
                            disabled={busy}
                            className="outline"
                            onClick={() => {
                              edit(r);
                              notify("");
                              fail("");
                            }}
                          >
                            Edit
                          </button>{" "}
                          <button
                            disabled={busy}
                            className="danger"
                            onClick={() => save("DELETE", r.id)}
                          >
                            Delete
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
              {!rows.length && <p>No records found.</p>}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
