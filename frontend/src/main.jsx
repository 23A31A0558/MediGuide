import { demo } from "./demo";
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { loadHospital } from "./api";
import { Navbar, Footer, sections, Notice } from "./Shared";
import {
  Home,
  NavigationForm,
  Directory,
  FeedbackForm,
  FAQAssistant,
} from "./Visitor";
import { AdminDashboard } from "./Admin";
import "./styles.css";

function App() {
  const [hash, setHash] = useState(location.hash),
    [data, setData] = useState(null),
    [error, fail] = useState("");
  const [key, target] = hash.slice(1).split("/");
  const page = Object.hasOwn(sections, key) || key === "admin" ? key : "home";
  async function refresh() {
    setData(await loadHospital());
    fail("");
  }
  function load() {
    refresh().catch(() =>
      fail(
        "Could not load hospital data. Check the Spring Boot server and MySQL connection.",
      ),
    );
  }
  useEffect(() => {
    function navigate() {
      setHash(location.hash);
      window.scrollTo(0, 0);
      load();
    }
    window.addEventListener("hashchange", navigate);
    load();
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  function content() {
    if (demo && ["admin","feedback"].includes(page)) return <p>This feature requires the full application. <a href="#home">Go home</a></p>;
    if (!data) return error ? null : <p>Loading hospital data…</p>;
    switch (page) {
      case "home":
        return <Home data={data} />;
      case "admin":
        return <AdminDashboard data={data} refresh={refresh} />;
      case "routes":
        return (
          <div className="narrow">
            <NavigationForm
              key={hash}
              routes={data.routes}
              target={new URLSearchParams("name=" + (target || "")).get("name")}
            />
          </div>
        );
      case "feedback":
        return <FeedbackForm />;
      case "faqs":
        return <FAQAssistant faqs={data.faqs} />;
      default:
        return <Directory key={page} data={data} kind={page} />;
    }
  }
  return (
    <>
      <Navbar page={page} />
      {demo && <div className="demo">Visitor demo · Fictional hospital · Admin and feedback are available in the full application.</div>}
      <main className="wrap">
        {page !== "home" && <h1>{sections[page] || "Administration"}</h1>}
        {error && (
          <>
            <Notice error={error} />
            <button onClick={load}>Retry</button>
          </>
        )}
        {content()}
      </main>
      <Footer />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
