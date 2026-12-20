import { demo, sample } from "./demo";
// Spring Boot serves this site and the API from the same origin.
export async function api(path, method = "GET", data) {
  if (demo) return sample(path, data);
  const result = await fetch("/api/" + path, {
    method,
    credentials: "same-origin",
    headers: {
      "X-MediGuide": "1",
      ...(data ? { "Content-Type": "application/json" } : {}),
    },
    body: JSON.stringify(data),
  });
  const text = await result.text();
  const value =
    text && result.headers.get("content-type")?.includes("json")
      ? JSON.parse(text)
      : null;
  if (!result.ok) {
    const error = new Error(
      value?.message ||
        "Request failed (" + result.status + "). Please try again.",
    );
    error.status = result.status;
    throw error;
  }
  return value;
}
export async function loadHospital() {
  const keys = ["departments", "doctors", "routes", "information", "faqs"];
  const entries = await Promise.all(
    keys.map(async (key) => [key, await api(key)]),
  );
  return Object.fromEntries(entries);
}
