export type GradeLetter = "S" | "A" | "B" | "C";

export function tripleGrade(letter: GradeLetter) {
  return `${letter}${letter}${letter}`;
}

export function gradeTone(letter: GradeLetter) {
  if (letter === "S") return "text-emerald-300";
  if (letter === "A") return "text-sky-300";
  if (letter === "B") return "text-amber-200";
  return "text-zinc-400";
}
