export const demo = import.meta.env.DEMO;

export async function sample(path, data) {
  if (path === "faqs/ask") {
    const faqs = await sample("faqs");
    const clean = text => " " + text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim() + " ";
    const question = clean(data.question);
    let best = 0, answer;
    for (const faq of faqs) {
      if (clean(faq.question) === question) return { answer: faq.answer };
      for (const keyword of faq.keywords.split(",")) {
        const phrase = clean(keyword);
        if (phrase.trim() && phrase.length > best && question.includes(phrase)) {
          answer = faq.answer;
          best = phrase.length;
        }
      }
    }
    return { answer: answer || "Please visit main reception on the ground floor or dial extension 101." };
  }
  if (!["departments", "doctors", "information", "routes", "faqs"].includes(path))
    throw new Error("This feature requires the Spring Boot server.");
  const response = await fetch("/sample/" + path + ".json");
  if (!response.ok) throw new Error("Visitor data unavailable.");
  return response.json();
}
