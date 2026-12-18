import { FilloutStandardEmbed } from "@fillout/react";

export function meta() {
  return [{ title: "Registration | JT Innoventions ’26" }];
}

export default function Register() {
  return (
    <main className="h-dvh w-full bg-surface pt-[var(--nav-height)]" aria-label="Registration">
      <FilloutStandardEmbed filloutId="9Uh3MNjXVrus" inheritParameters />
    </main>
  );
}
