export type Turn = { role: "user" | "assistant"; content: string };
const key = "ali-portfolio-chat";
export const unclear = "I didn’t understand what you meant. Could you rephrase that?";

export function readSession(): Turn[] {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    if (Array.isArray(saved) && saved.every(t => t &&
      (t.role === "user" || t.role === "assistant") && typeof t.content === "string")) return saved;
  } catch { /* Keep chat usable without storage. */ }
  return [];
}

export function saveSession(turns: Turn[]) {
  try {
    if (turns.length) sessionStorage.setItem(key, JSON.stringify(turns));
    else sessionStorage.removeItem(key);
  } catch { /* The in-memory transcript still works. */ }
}

// Catch high-confidence noise before either the model or the outage fallback.
// Leave natural-language typos, short acronyms and non-Latin scripts to the model.
function looksRandom(input: string) {
  if (!/[\p{L}\p{N}]/u.test(input)) return true;
  if (/[^\x00-\x7f]/.test(input)) return false;
  const words = input.match(/[a-z0-9]+/g) ?? [];
  const compact = words.join("");
  if (compact.length >= 5 && ["qwertyuiop","asdfghjkl","zxcvbnm","poiuytrewq","lkjhgfdsa","mnbvcxz"]
    .some(row => row.includes(compact))) return true;
  return words.length > 0 && words.every(word => {
    if (/^([a-z0-9]{1,3})\1{2,}\1?$/.test(word) && word.length >= 5) return true;
    if (/^([a-z]{2})\1{2,}[a-z]?$/.test(word)) return true;
    const letters = word.replace(/[0-9]/g, "");
    if (letters.length < 6) return /^[bcdfghjklmnpqrstvwxyz]{5}$/.test(letters);
    const vowels = letters.match(/[aeiouy]/g)?.length ?? 0;
    if (/^(?:strengths?|postgresql|typescript|javascript|pytorch|scripts?)$/.test(letters)) return false;
    return vowels === 0 || (vowels <= 2 && /[^aeiouy]{5}/.test(letters)) ||
      /^(?:asdf|qwerty|zxcv|hjkl)/.test(letters);
  });
}

// Use the transcript directly, including messages older than the model context.
export function sessionReply(question: string, history: Turn[]) {
  const q = question.toLowerCase().trim().replace(/[?.!,]+$/, "").replace(/\s+/g, " ");
  if (looksRandom(q)) return unclear;

  const visitor = /\bmy (?:very )?(?:first|second|third|last|previous|initial|earliest) (?:question|message|prompt)\b|\bwhat (?:did|have) i (?:just )?(?:ask|asked|say|said|type|send|write|tell)\b/.test(q);
  const assistant = /\byour (?:first|last|previous) (?:answer|reply|response)\b|\bwhat did you (?:just )?(?:say|answer|reply)\b/.test(q);
  if (!visitor && !assistant) return;
  const messages = history.filter(turn => turn.role === (visitor ? "user" : "assistant"));
  const index = /\b(first|start|beginning|initial|earliest)\b/.test(q) ? 0 :
    /\bsecond\b/.test(q) ? 1 : /\bthird\b/.test(q) ? 2 : messages.length - 1;
  const match = messages[index];
  if (!match) return "I don’t have that message in this chat yet.";
  return (visitor ? "You wrote" : "My reply was") + " “" + match.content + "”";
}
