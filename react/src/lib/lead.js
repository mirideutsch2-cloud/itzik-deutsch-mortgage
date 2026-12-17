/* Lead logic — same as the HTML version (site.js): validation, UTM memory, send to the endpoint in
   <meta name="lead-endpoint"> (empty for now), never block more than 2.5s, then the thank-you page. */
const SRC_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"];

export function rememberSource() {
  try {
    const q = new URLSearchParams(location.search);
    if (SRC_KEYS.some(k => q.get(k))) sessionStorage.setItem("lead_src", JSON.stringify(Object.fromEntries(SRC_KEYS.map(k => [k, q.get(k) || ""]))));
  } catch (e) {}
}
const source = () => { try { return JSON.parse(sessionStorage.getItem("lead_src") || "{}"); } catch (e) { return {}; } };

const ENDPOINT = () => (document.querySelector('meta[name="lead-endpoint"]') || {}).content || "";

function sendLead(lead) {
  const url = ENDPOINT();
  if (!url) return Promise.resolve();
  const body = new URLSearchParams({ ...lead, ...source(), page: location.pathname, ts: new Date().toISOString() });
  const req = fetch(url, { method: "POST", mode: "no-cors", body, keepalive: true }).catch(() => {});
  return Promise.race([req, new Promise(r => setTimeout(r, 2500))]);
}

/* returns { bad: [...], badFields: [...] } or submits and redirects */
export function validate({ name, phone, income }) {
  const bad = [], badFields = [];
  const p = phone.replace(/[^\d+]/g, "");
  if (!income) bad.push("האם יש הכנסה קבועה");
  if (name.trim().length < 2) { bad.push("שם"); badFields.push("name"); }
  if (!/^(\+?972|0)5\d{8}$/.test(p) && !/^0\d{8,9}$/.test(p)) { bad.push("טלפון תקין"); badFields.push("phone"); }
  return { bad, badFields, phone: p };
}

export async function submitLead({ variant, form, name, phone, income }) {
  const lead = { variant, form, name: name.trim(), phone, income: income === "yes" ? "כן" : "לא" };
  (window.dataLayer = window.dataLayer || []).push({ event: "lead", variant, form, income });
  await sendLead(lead);
  location.href = "thanks.html?v=" + variant + "&income=" + income;
}

/* thank-you page: report the lead (variant + steady income) to the pixel / GTM */
export function reportThankYou() {
  const q = new URLSearchParams(location.search), data = { variant: q.get("v") || "", income: q.get("income") || "" };
  (window.dataLayer = window.dataLayer || []).push({ event: "lead_thankyou", ...data });
  if (typeof window.fbq === "function") window.fbq("track", "Lead", data);
}
