import DeviceFlipCard from "../components/DeviceFlipCard";
import { deviceDefinitions } from "../data/deviceDefinitions.js";

const rhetDevices = [
  "Anaphora",
  "Antithesis",
  "Inferences",
  "Oxymoron",
  "Pun",
  "Sarcasm",
  "Rhetoric",
  "Exigence",
  "SOAPStone",
  "Rhetorical Triangle",
  "Assonance",
  "Asyndeton",
  "Dialect",
  "Ellipsis",
  "Epistrophe",
  "Euphemism",
  "Figurative Language",
  "Jargon",
  "Paradox",
  "Parallel Structure",
  "Polysyndeton",
  "Satire",
  "Style",
  "Syntax",
  "Vernacular",
];

export default function Home() {
  return (
    <section id="rhetorical-devices" aria-label="Rhetorical device study cards">
      {rhetDevices.map((device) => {
        const entry = deviceDefinitions[device];
        const example = entry?.examples?.[0] ?? "";
        return (
          <DeviceFlipCard
            key={device}
            name={device}
            definition={entry?.definition ?? "No definition yet."}
            example={example}
          />
        );
      })}
    </section>
  );
}
