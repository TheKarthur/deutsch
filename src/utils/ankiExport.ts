import type { Verb } from '../data/verbs';

export function exportToAnki(verbs: Verb[], filename: string) {
  // Anki default import format (tab separated values)
  // Field 1: Infinitiv
  // Field 2: Translation
  // Field 3: Präteritum
  // Field 4: Partizip II (with auxiliary)
  // Field 5: Example
  
  const content = verbs.map(verb => {
    return [
      verb.infinitive,
      verb.translation,
      verb.praeteritum,
      `${verb.auxiliary} ${verb.partizipII}`,
      verb.example
    ].join('\t');
  }).join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  
  // Cleanup
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
