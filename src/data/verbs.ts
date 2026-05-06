export type VerbLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface Verb {
  id: string;
  infinitive: string;
  translation: string;
  praeteritum: string;
  partizipII: string;
  auxiliary: 'haben' | 'sein';
  example: string;
  level: VerbLevel;
  isSeparable?: boolean;
  prefix?: string;
  separatedForm?: string;
  separableExample?: string;
}

export const verbs: Verb[] = [
  // ================= A1 Verbs =================
  { id: 'sein-a1', infinitive: 'sein', translation: 'ser, estar', praeteritum: 'war', partizipII: 'gewesen', auxiliary: 'sein', example: 'Ich bin in Berlin.', level: 'A1' },
  { id: 'haben-a1', infinitive: 'haben', translation: 'ter', praeteritum: 'hatte', partizipII: 'gehabt', auxiliary: 'haben', example: 'Ich habe einen Hund.', level: 'A1' },
  { id: 'werden-a1', infinitive: 'werden', translation: 'tornar-se', praeteritum: 'wurde', partizipII: 'geworden', auxiliary: 'sein', example: 'Ich werde Arzt.', level: 'A1' },
  { id: 'können-a1', infinitive: 'können', translation: 'poder, conseguir', praeteritum: 'konnte', partizipII: 'gekonnt', auxiliary: 'haben', example: 'Ich kann Deutsch sprechen.', level: 'A1' },
  { id: 'müssen-a1', infinitive: 'müssen', translation: 'ter que, precisar', praeteritum: 'musste', partizipII: 'gemusst', auxiliary: 'haben', example: 'Ich muss jetzt gehen.', level: 'A1' },
  { id: 'sagen-a1', infinitive: 'sagen', translation: 'dizer', praeteritum: 'sagte', partizipII: 'gesagt', auxiliary: 'haben', example: 'Was hast du gesagt?', level: 'A1' },
  { id: 'machen-a1', infinitive: 'machen', translation: 'fazer', praeteritum: 'machte', partizipII: 'gemacht', auxiliary: 'haben', example: 'Was machst du am Wochenende?', level: 'A1' },
  { id: 'geben-a1', infinitive: 'geben', translation: 'dar, haver', praeteritum: 'gab', partizipII: 'gegeben', auxiliary: 'haben', example: 'Es gibt ein Problem.', level: 'A1' },
  { id: 'kommen-a1', infinitive: 'kommen', translation: 'vir', praeteritum: 'kam', partizipII: 'gekommen', auxiliary: 'sein', example: 'Ich komme aus Brasilien.', level: 'A1' },
  { id: 'gehen-a1', infinitive: 'gehen', translation: 'ir', praeteritum: 'ging', partizipII: 'gegangen', auxiliary: 'sein', example: 'Wir gehen ins Kino.', level: 'A1' },
  { id: 'sehen-a1', infinitive: 'sehen', translation: 'ver', praeteritum: 'sah', partizipII: 'gesehen', auxiliary: 'haben', example: 'Ich sehe dich.', level: 'A1' },
  { id: 'wollen-a1', infinitive: 'wollen', translation: 'querer', praeteritum: 'wollte', partizipII: 'gewollt', auxiliary: 'haben', example: 'Ich will ein Auto kaufen.', level: 'A1' },
  { id: 'trinken-a1', infinitive: 'trinken', translation: 'beber', praeteritum: 'trank', partizipII: 'getrunken', auxiliary: 'haben', example: 'Ich trinke gern Kaffee.', level: 'A1' },
  { id: 'essen-a1', infinitive: 'essen', translation: 'comer', praeteritum: 'aß', partizipII: 'gegessen', auxiliary: 'haben', example: 'Wir essen Pizza.', level: 'A1' },
  { id: 'schlafen-a1', infinitive: 'schlafen', translation: 'dormir', praeteritum: 'schlief', partizipII: 'geschlafen', auxiliary: 'haben', example: 'Das Baby schläft.', level: 'A1' },
  { id: 'arbeiten-a1', infinitive: 'arbeiten', translation: 'trabalhar', praeteritum: 'arbeitete', partizipII: 'gearbeitet', auxiliary: 'haben', example: 'Ich arbeite jeden Tag.', level: 'A1' },
  { id: 'wohnen-a1', infinitive: 'wohnen', translation: 'morar', praeteritum: 'wohnte', partizipII: 'gewohnt', auxiliary: 'haben', example: 'Ich wohne in München.', level: 'A1' },
  { id: 'lernen-a1', infinitive: 'lernen', translation: 'aprender, estudar', praeteritum: 'lernte', partizipII: 'gelernt', auxiliary: 'haben', example: 'Ich lerne Deutsch.', level: 'A1' },
  { id: 'spielen-a1', infinitive: 'spielen', translation: 'jogar, brincar', praeteritum: 'spielte', partizipII: 'gespielt', auxiliary: 'haben', example: 'Die Kinder spielen im Park.', level: 'A1' },
  { id: 'kaufen-a1', infinitive: 'kaufen', translation: 'comprar', praeteritum: 'kaufte', partizipII: 'gekauft', auxiliary: 'haben', example: 'Ich kaufe Brot.', level: 'A1' },
  { id: 'lesen-a1', infinitive: 'lesen', translation: 'ler', praeteritum: 'las', partizipII: 'gelesen', auxiliary: 'haben', example: 'Er liest ein Buch.', level: 'A1' },
  { id: 'schreiben-a1', infinitive: 'schreiben', translation: 'escrever', praeteritum: 'schrieb', partizipII: 'geschrieben', auxiliary: 'haben', example: 'Ich schreibe einen Brief.', level: 'A1' },
  { id: 'sprechen-a1', infinitive: 'sprechen', translation: 'falar', praeteritum: 'sprach', partizipII: 'gesprochen', auxiliary: 'haben', example: 'Sie spricht drei Sprachen.', level: 'A1' },

  // ================= A2 Verbs =================
  { id: 'denken-a2', infinitive: 'denken', translation: 'pensar', praeteritum: 'dachte', partizipII: 'gedacht', auxiliary: 'haben', example: 'Ich denke an dich.', level: 'A2' },
  { id: 'wissen-a2', infinitive: 'wissen', translation: 'saber', praeteritum: 'wusste', partizipII: 'gewusst', auxiliary: 'haben', example: 'Ich weiß es nicht.', level: 'A2' },
  { id: 'finden-a2', infinitive: 'finden', translation: 'achar, encontrar', praeteritum: 'fand', partizipII: 'gefunden', auxiliary: 'haben', example: 'Ich finde das gut.', level: 'A2' },
  { id: 'bleiben-a2', infinitive: 'bleiben', translation: 'ficar, permanecer', praeteritum: 'blieb', partizipII: 'geblieben', auxiliary: 'sein', example: 'Ich bleibe zu Hause.', level: 'A2' },
  { id: 'lassen-a2', infinitive: 'lassen', translation: 'deixar', praeteritum: 'ließ', partizipII: 'gelassen', auxiliary: 'haben', example: 'Lass mich in Ruhe.', level: 'A2' },
  { id: 'heißen-a2', infinitive: 'heißen', translation: 'chamar-se, significar', praeteritum: 'hieß', partizipII: 'geheißen', auxiliary: 'haben', example: 'Wie heißt das auf Deutsch?', level: 'A2' },
  { id: 'zeigen-a2', infinitive: 'zeigen', translation: 'mostrar', praeteritum: 'zeigte', partizipII: 'gezeigt', auxiliary: 'haben', example: 'Können Sie mir das zeigen?', level: 'A2' },
  { id: 'bringen-a2', infinitive: 'bringen', translation: 'trazer', praeteritum: 'brachte', partizipII: 'gebracht', auxiliary: 'haben', example: 'Er bringt ein Geschenk mit.', level: 'A2' },
  { id: 'leben-a2', infinitive: 'leben', translation: 'viver', praeteritum: 'lebte', partizipII: 'gelebt', auxiliary: 'haben', example: 'Wir leben in Europa.', level: 'A2' },
  { id: 'fahren-a2', infinitive: 'fahren', translation: 'dirigir, ir (veículo)', praeteritum: 'fuhr', partizipII: 'gefahren', auxiliary: 'sein', example: 'Ich fahre nach Berlin.', level: 'A2' },
  { id: 'antworten-a2', infinitive: 'antworten', translation: 'responder', praeteritum: 'antwortete', partizipII: 'geantwortet', auxiliary: 'haben', example: 'Bitte antworten Sie mir schnell.', level: 'A2' },
  { id: 'fragen-a2', infinitive: 'fragen', translation: 'perguntar', praeteritum: 'fragte', partizipII: 'gefragt', auxiliary: 'haben', example: 'Darf ich etwas fragen?', level: 'A2' },
  { id: 'brauchen-a2', infinitive: 'brauchen', translation: 'precisar', praeteritum: 'brauchte', partizipII: 'gebraucht', auxiliary: 'haben', example: 'Ich brauche deine Hilfe.', level: 'A2' },
  { id: 'glauben-a2', infinitive: 'glauben', translation: 'acreditar, achar', praeteritum: 'glaubte', partizipII: 'geglaubt', auxiliary: 'haben', example: 'Ich glaube dir.', level: 'A2' },
  { id: 'helfen-a2', infinitive: 'helfen', translation: 'ajudar', praeteritum: 'half', partizipII: 'geholfen', auxiliary: 'haben', example: 'Kannst du mir helfen?', level: 'A2' },
  { id: 'kennen-a2', infinitive: 'kennen', translation: 'conhecer', praeteritum: 'kannte', partizipII: 'gekannt', auxiliary: 'haben', example: 'Ich kenne ihn sehr gut.', level: 'A2' },
  { id: 'stehen-a2', infinitive: 'stehen', translation: 'estar em pé, ficar', praeteritum: 'stand', partizipII: 'gestanden', auxiliary: 'haben', example: 'Das Auto steht auf der Straße.', level: 'A2' },
  { id: 'liegen-a2', infinitive: 'liegen', translation: 'estar deitado, localizar-se', praeteritum: 'lag', partizipII: 'gelegen', auxiliary: 'haben', example: 'Das Buch liegt auf dem Tisch.', level: 'A2' },
  { id: 'sitzen-a2', infinitive: 'sitzen', translation: 'estar sentado', praeteritum: 'saß', partizipII: 'gesessen', auxiliary: 'haben', example: 'Wir sitzen im Café.', level: 'A2' },
  { id: 'tragen-a2', infinitive: 'tragen', translation: 'vestir, carregar', praeteritum: 'trug', partizipII: 'getragen', auxiliary: 'haben', example: 'Sie trägt ein rotes Kleid.', level: 'A2' },
  { id: 'treffen-a2', infinitive: 'treffen', translation: 'encontrar', praeteritum: 'traf', partizipII: 'getroffen', auxiliary: 'haben', example: 'Wir treffen uns um acht.', level: 'A2' },

  // ================= B1 Verbs =================
  { id: 'entscheiden-b1', infinitive: 'entscheiden', translation: 'decidir', praeteritum: 'entschied', partizipII: 'entschieden', auxiliary: 'haben', example: 'Wir haben uns für dieses Hotel entschieden.', level: 'B1' },
  { id: 'empfehlen-b1', infinitive: 'empfehlen', translation: 'recomendar', praeteritum: 'empfahl', partizipII: 'empfohlen', auxiliary: 'haben', example: 'Ich kann dieses Restaurant empfehlen.', level: 'B1' },
  { id: 'entwickeln-b1', infinitive: 'entwickeln', translation: 'desenvolver', praeteritum: 'entwickelte', partizipII: 'entwickelt', auxiliary: 'haben', example: 'Die Firma entwickelt eine neue Software.', level: 'B1' },
  { id: 'erklären-b1', infinitive: 'erklären', translation: 'explicar', praeteritum: 'erklärte', partizipII: 'erklärt', auxiliary: 'haben', example: 'Kannst du mir das erklären?', level: 'B1' },
  { id: 'erwarten-b1', infinitive: 'erwarten', translation: 'esperar (algo)', praeteritum: 'erwartete', partizipII: 'erwartet', auxiliary: 'haben', example: 'Ich erwarte dich um acht Uhr.', level: 'B1' },
  { id: 'gehören-b1', infinitive: 'gehören', translation: 'pertencer', praeteritum: 'gehörte', partizipII: 'gehört', auxiliary: 'haben', example: 'Das Buch gehört mir.', level: 'B1' },
  { id: 'passieren-b1', infinitive: 'passieren', translation: 'acontecer', praeteritum: 'passierte', partizipII: 'passiert', auxiliary: 'sein', example: 'Was ist gestern passiert?', level: 'B1' },
  { id: 'verstehen-b1', infinitive: 'verstehen', translation: 'entender', praeteritum: 'verstand', partizipII: 'verstanden', auxiliary: 'haben', example: 'Ich habe die Frage nicht verstanden.', level: 'B1' },
  { id: 'versuchen-b1', infinitive: 'versuchen', translation: 'tentar', praeteritum: 'versuchte', partizipII: 'versucht', auxiliary: 'haben', example: 'Ich werde es versuchen.', level: 'B1' },
  { id: 'bieten-b1', infinitive: 'bieten', translation: 'oferecer', praeteritum: 'bot', partizipII: 'geboten', auxiliary: 'haben', example: 'Das Hotel bietet ein gutes Frühstück.', level: 'B1' },
  { id: 'aufhören-b1', infinitive: 'aufhören', translation: 'parar', praeteritum: 'hörte auf', partizipII: 'aufgehört', auxiliary: 'haben', example: 'Hör auf zu weinen!', level: 'B1' },
  { id: 'bedeuten-b1', infinitive: 'bedeuten', translation: 'significar', praeteritum: 'bedeutete', partizipII: 'bedeutet', auxiliary: 'haben', example: 'Was bedeutet dieses Wort?', level: 'B1' },
  { id: 'beginnen-b1', infinitive: 'beginnen', translation: 'começar', praeteritum: 'begann', partizipII: 'begonnen', auxiliary: 'haben', example: 'Der Kurs beginnt morgen.', level: 'B1' },
  { id: 'erkennen-b1', infinitive: 'erkennen', translation: 'reconhecer', praeteritum: 'erkannte', partizipII: 'erkannt', auxiliary: 'haben', example: 'Ich habe ihn sofort erkannt.', level: 'B1' },
  { id: 'fehlen-b1', infinitive: 'fehlen', translation: 'faltar', praeteritum: 'fehlte', partizipII: 'gefehlt', auxiliary: 'haben', example: 'Mir fehlen die Worte.', level: 'B1' },
  { id: 'folgen-b1', infinitive: 'folgen', translation: 'seguir', praeteritum: 'folgte', partizipII: 'gefolgt', auxiliary: 'sein', example: 'Bitte folgen Sie mir.', level: 'B1' },
  { id: 'gewinnen-b1', infinitive: 'gewinnen', translation: 'ganhar', praeteritum: 'gewann', partizipII: 'gewonnen', auxiliary: 'haben', example: 'Unsere Mannschaft hat gewonnen.', level: 'B1' },
  { id: 'hoffen-b1', infinitive: 'hoffen', translation: 'esperar, ter esperança', praeteritum: 'hoffte', partizipII: 'gehofft', auxiliary: 'haben', example: 'Ich hoffe, dass alles gut wird.', level: 'B1' },
  { id: 'interessieren-b1', infinitive: 'interessieren', translation: 'interessar', praeteritum: 'interessierte', partizipII: 'interessiert', auxiliary: 'haben', example: 'Das interessiert mich nicht.', level: 'B1' },

  // ================= B2 Verbs =================
  { id: 'berücksichtigen-b2', infinitive: 'berücksichtigen', translation: 'considerar, levar em conta', praeteritum: 'berücksichtigte', partizipII: 'berücksichtigt', auxiliary: 'haben', example: 'Wir müssen alle Faktoren berücksichtigen.', level: 'B2' },
  { id: 'vermeiden-b2', infinitive: 'vermeiden', translation: 'evitar', praeteritum: 'vermied', partizipII: 'vermieden', auxiliary: 'haben', example: 'Er versuchte, den Konflikt zu vermeiden.', level: 'B2' },
  { id: 'beeinflussen-b2', infinitive: 'beeinflussen', translation: 'influenciar', praeteritum: 'beeinflusste', partizipII: 'beeinflusst', auxiliary: 'haben', example: 'Das Wetter beeinflusst meine Stimmung.', level: 'B2' },
  { id: 'bestätigen-b2', infinitive: 'bestätigen', translation: 'confirmar', praeteritum: 'bestätigte', partizipII: 'bestätigt', auxiliary: 'haben', example: 'Bitte bestätigen Sie Ihre Reservierung.', level: 'B2' },
  { id: 'entstehen-b2', infinitive: 'entstehen', translation: 'surgir, originar-se', praeteritum: 'entstand', partizipII: 'entstanden', auxiliary: 'sein', example: 'Hier entsteht ein neues Einkaufszentrum.', level: 'B2' },
  { id: 'erfordern-b2', infinitive: 'erfordern', translation: 'exigir, requerer', praeteritum: 'erforderte', partizipII: 'erfordert', auxiliary: 'haben', example: 'Dieser Job erfordert viel Geduld.', level: 'B2' },
  { id: 'unterstützen-b2', infinitive: 'unterstützen', translation: 'apoiar', praeteritum: 'unterstützte', partizipII: 'unterstützt', auxiliary: 'haben', example: 'Ich werde dich bei deinem Projekt unterstützen.', level: 'B2' },
  { id: 'verursachen-b2', infinitive: 'verursachen', translation: 'causar', praeteritum: 'verursachte', partizipII: 'verursacht', auxiliary: 'haben', example: 'Der Sturm hat große Schäden verursacht.', level: 'B2' },
  { id: 'ablehnen-b2', infinitive: 'ablehnen', translation: 'rejeitar, recusar', praeteritum: 'lehnte ab', partizipII: 'abgelehnt', auxiliary: 'haben', example: 'Er hat das Angebot abgelehnt.', level: 'B2' },
  { id: 'aufgeben-b2', infinitive: 'aufgeben', translation: 'desistir, abrir mão', praeteritum: 'gab auf', partizipII: 'aufgegeben', auxiliary: 'haben', example: 'Du darfst jetzt nicht aufgeben!', level: 'B2' },
  { id: 'behaupten-b2', infinitive: 'behaupten', translation: 'afirmar, sustentar', praeteritum: 'behauptete', partizipII: 'behauptet', auxiliary: 'haben', example: 'Er behauptet, dass er unschuldig ist.', level: 'B2' },
  { id: 'fordern-b2', infinitive: 'fordern', translation: 'exigir, reivindicar', praeteritum: 'forderte', partizipII: 'gefordert', auxiliary: 'haben', example: 'Die Arbeiter fordern mehr Lohn.', level: 'B2' },
  { id: 'überzeugen-b2', infinitive: 'überzeugen', translation: 'convencer', praeteritum: 'überzeugte', partizipII: 'überzeugt', auxiliary: 'haben', example: 'Ihre Argumente haben mich überzeugt.', level: 'B2' },
  { id: 'vergleichen-b2', infinitive: 'vergleichen', translation: 'comparar', praeteritum: 'verglich', partizipII: 'verglichen', auxiliary: 'haben', example: 'Man kann diese beiden Situationen nicht vergleichen.', level: 'B2' },
  { id: 'verlassen-b2', infinitive: 'verlassen', translation: 'abandonar, deixar', praeteritum: 'verließ', partizipII: 'verlassen', auxiliary: 'haben', example: 'Sie hat das Haus früh verlassen.', level: 'B2' },
  { id: 'vermuten-b2', infinitive: 'vermuten', translation: 'supor, suspeitar', praeteritum: 'vermutete', partizipII: 'vermutet', auxiliary: 'haben', example: 'Ich vermute, dass er lügt.', level: 'B2' },

  // ================= C1 Verbs =================
  { id: 'gewährleisten-c1', infinitive: 'gewährleisten', translation: 'garantir, assegurar', praeteritum: 'gewährleistete', partizipII: 'gewährleistet', auxiliary: 'haben', example: 'Sicherheit muss unter allen Umständen gewährleistet werden.', level: 'C1' },
  { id: 'vernachlässigen-c1', infinitive: 'vernachlässigen', translation: 'negligenciar', praeteritum: 'vernachlässigte', partizipII: 'vernachlässigt', auxiliary: 'haben', example: 'Er hat in letzter Zeit seine Pflichten vernachlässigt.', level: 'C1' },
  { id: 'widersprechen-c1', infinitive: 'widersprechen', translation: 'contradizer', praeteritum: 'widersprach', partizipII: 'widersprochen', auxiliary: 'haben', example: 'Ich muss Ihnen in diesem Punkt leider widersprechen.', level: 'C1' },
  { id: 'vollziehen-c1', infinitive: 'vollziehen', translation: 'executar, realizar, consumar', praeteritum: 'vollzog', partizipII: 'vollzogen', auxiliary: 'haben', example: 'Der Wandel vollzieht sich langsam.', level: 'C1' },
  { id: 'verdrängen-c1', infinitive: 'verdrängen', translation: 'reprimir, suprimir', praeteritum: 'verdrängte', partizipII: 'verdrängt', auxiliary: 'haben', example: 'Er versucht, die schlechten Erinnerungen zu verdrängen.', level: 'C1' },
  { id: 'absolvieren-c1', infinitive: 'absolvieren', translation: 'concluir, formar-se', praeteritum: 'absolvierte', partizipII: 'absolviert', auxiliary: 'haben', example: 'Sie hat ihr Studium erfolgreich absolviert.', level: 'C1' },
  { id: 'auslösen-c1', infinitive: 'auslösen', translation: 'desencadear, provocar', praeteritum: 'löste aus', partizipII: 'ausgelöst', auxiliary: 'haben', example: 'Das Virus löst eine schwere Krankheit aus.', level: 'C1' },
  { id: 'bewerten-c1', infinitive: 'bewerten', translation: 'avaliar, classificar', praeteritum: 'bewertete', partizipII: 'bewertet', auxiliary: 'haben', example: 'Die Jury bewertet die Leistung der Teilnehmer.', level: 'C1' },
  { id: 'durchsetzen-c1', infinitive: 'durchsetzen', translation: 'impor, fazer valer', praeteritum: 'setzte durch', partizipII: 'durchgesetzt', auxiliary: 'haben', example: 'Er konnte seine Ideen endlich durchsetzen.', level: 'C1' },
  { id: 'erörtern-c1', infinitive: 'erörtern', translation: 'debater, discutir a fundo', praeteritum: 'erörterte', partizipII: 'erörtert', auxiliary: 'haben', example: 'Dieses Thema müssen wir noch ausführlich erörtern.', level: 'C1' },
  { id: 'hervorbringen-c1', infinitive: 'hervorbringen', translation: 'produzir, gerar', praeteritum: 'brachte hervor', partizipII: 'hervorgebracht', auxiliary: 'haben', example: 'Die Natur bringt ständig neues Leben hervor.', level: 'C1' },
  { id: 'rechtfertigen-c1', infinitive: 'rechtfertigen', translation: 'justificar', praeteritum: 'rechtfertigte', partizipII: 'gerechtfertigt', auxiliary: 'haben', example: 'Du musst dein Verhalten nicht rechtfertigen.', level: 'C1' },
  { id: 'vermitteln-c1', infinitive: 'vermitteln', translation: 'transmitir, intermediar', praeteritum: 'vermittelte', partizipII: 'vermittelt', auxiliary: 'haben', example: 'Die Schule soll nicht nur Wissen, sondern auch Werte vermitteln.', level: 'C1' },
  { id: 'zögern-c1', infinitive: 'zögern', translation: 'hesitar', praeteritum: 'zögerte', partizipII: 'gezögert', auxiliary: 'haben', example: 'Er zögerte einen Moment, bevor er antwortete.', level: 'C1' },

  // ================= C2 Verbs =================
  { id: 'veranschaulichen-c2', infinitive: 'veranschaulichen', translation: 'ilustrar, exemplificar', praeteritum: 'veranschaulichte', partizipII: 'veranschaulicht', auxiliary: 'haben', example: 'Dieses Beispiel veranschaulicht die Komplexität des Problems.', level: 'C2' },
  { id: 'bagatellisieren-c2', infinitive: 'bagatellisieren', translation: 'minimizar, menosprezar', praeteritum: 'bagatellisierte', partizipII: 'bagatellisiert', auxiliary: 'haben', example: 'Wir dürfen diese Vorfälle nicht einfach bagatellisieren.', level: 'C2' },
  { id: 'implizieren-c2', infinitive: 'implizieren', translation: 'implicar', praeteritum: 'implizierte', partizipII: 'impliziert', auxiliary: 'haben', example: 'Ihre Aussage impliziert, dass er gelogen hat.', level: 'C2' },
  { id: 'fingieren-c2', infinitive: 'fingieren', translation: 'fingir, simular', praeteritum: 'fingierte', partizipII: 'fingiert', auxiliary: 'haben', example: 'Er fingierte einen Diebstahl, um das Geld zu bekommen.', level: 'C2' },
  { id: 'suggerieren-c2', infinitive: 'suggerieren', translation: 'sugerir, induzir', praeteritum: 'suggerierte', partizipII: 'suggeriert', auxiliary: 'haben', example: 'Der Artikel suggeriert, dass die Wirtschaft wächst.', level: 'C2' },
  { id: 'antizipieren-c2', infinitive: 'antizipieren', translation: 'antecipar', praeteritum: 'antizipierte', partizipII: 'antizipiert', auxiliary: 'haben', example: 'Gute Schachspieler antizipieren die Züge des Gegners.', level: 'C2' },
  { id: 'diffamieren-c2', infinitive: 'diffamieren', translation: 'difamar, caluniar', praeteritum: 'diffamierte', partizipII: 'diffamiert', auxiliary: 'haben', example: 'Er wurde in der Presse systematisch diffamiert.', level: 'C2' },
  { id: 'konterkarieren-c2', infinitive: 'konterkarieren', translation: 'frustrar, contrariar (esforços)', praeteritum: 'konterkarierte', partizipII: 'konterkariert', auxiliary: 'haben', example: 'Diese Maßnahme konterkariert unsere Bemühungen um mehr Umweltschutz.', level: 'C2' },
  { id: 'postulieren-c2', infinitive: 'postulieren', translation: 'postular, reivindicar', praeteritum: 'postulierte', partizipII: 'postuliert', auxiliary: 'haben', example: 'Der Wissenschaftler postuliert eine neue Theorie.', level: 'C2' },
  { id: 'relativieren-c2', infinitive: 'relativieren', translation: 'relativizar', praeteritum: 'relativierte', partizipII: 'relativiert', auxiliary: 'haben', example: 'Diese Aussage muss man im historischen Kontext relativieren.', level: 'C2' },
  { id: 'sanktionieren-c2', infinitive: 'sanktionieren', translation: 'sancionar, punir', praeteritum: 'sanktionierte', partizipII: 'sanktioniert', auxiliary: 'haben', example: 'Das Verhalten wird vom Gesetz streng sanktioniert.', level: 'C2' },
  { id: 'verifizieren-c2', infinitive: 'verifizieren', translation: 'verificar, comprovar', praeteritum: 'verifizierte', partizipII: 'verifiziert', auxiliary: 'haben', example: 'Die Daten müssen erst unabhängig verifiziert werden.', level: 'C2' },
  { id: 'zelebrieren-c2', infinitive: 'zelebrieren', translation: 'celebrar', praeteritum: 'zelebrierte', partizipII: 'zelebriert', auxiliary: 'haben', example: 'Sie zelebrieren jeden Erfolg mit einem Fest.', level: 'C2' },

  // ================= Trennbare Verben =================
  { id: 'anrufen-a1', infinitive: 'anrufen', translation: 'ligar (telefone)', praeteritum: 'rief an', partizipII: 'angerufen', auxiliary: 'haben', example: 'Ich habe ihn gestern angerufen.', level: 'A1', isSeparable: true, prefix: 'an', separatedForm: 'ruft ... an', separableExample: 'Ich rufe dich morgen an.' },
  { id: 'aufstehen-a1', infinitive: 'aufstehen', translation: 'levantar-se', praeteritum: 'stand auf', partizipII: 'aufgestanden', auxiliary: 'sein', example: 'Er ist früh aufgestanden.', level: 'A1', isSeparable: true, prefix: 'auf', separatedForm: 'steht ... auf', separableExample: 'Ich stehe jeden Tag um sieben Uhr auf.' },
  { id: 'einkaufen-a1', infinitive: 'einkaufen', translation: 'fazer compras', praeteritum: 'kaufte ein', partizipII: 'eingekauft', auxiliary: 'haben', example: 'Wir haben am Samstag eingekauft.', level: 'A1', isSeparable: true, prefix: 'ein', separatedForm: 'kauft ... ein', separableExample: 'Wir kaufen am Wochenende im Supermarkt ein.' },
  { id: 'mitkommen-a1', infinitive: 'mitkommen', translation: 'vir junto', praeteritum: 'kam mit', partizipII: 'mitgekommen', auxiliary: 'sein', example: 'Er ist nicht mitgekommen.', level: 'A1', isSeparable: true, prefix: 'mit', separatedForm: 'kommt ... mit', separableExample: 'Kommst du ins Kino mit?' },
  { id: 'vorstellen-a2', infinitive: 'vorstellen', translation: 'apresentar, imaginar', praeteritum: 'stellte vor', partizipII: 'vorgestellt', auxiliary: 'haben', example: 'Ich habe mich noch nicht vorgestellt.', level: 'A2', isSeparable: true, prefix: 'vor', separatedForm: 'stellt ... vor', separableExample: 'Ich stelle dir meinen Freund vor.' },
  { id: 'abfahren-a1', infinitive: 'abfahren', translation: 'partir, arrancar (veículo)', praeteritum: 'fuhr ab', partizipII: 'abgefahren', auxiliary: 'sein', example: 'Der Zug ist pünktlich abgefahren.', level: 'A1', isSeparable: true, prefix: 'ab', separatedForm: 'fährt ... ab', separableExample: 'Der Bus fährt in zehn Minuten ab.' },
  { id: 'anfangen-a2', infinitive: 'anfangen', translation: 'começar', praeteritum: 'fing an', partizipII: 'angefangen', auxiliary: 'haben', example: 'Der Film hat schon angefangen.', level: 'A2', isSeparable: true, prefix: 'an', separatedForm: 'fängt ... an', separableExample: 'Wann fängt der Unterricht an?' },
  { id: 'ausgehen-a2', infinitive: 'ausgehen', translation: 'sair (para passear/divertir)', praeteritum: 'ging aus', partizipII: 'ausgegangen', auxiliary: 'sein', example: 'Wir sind gestern Abend ausgegangen.', level: 'A2', isSeparable: true, prefix: 'aus', separatedForm: 'geht ... aus', separableExample: 'Gehst du heute Abend mit uns aus?' },
  { id: 'zumachen-a1', infinitive: 'zumachen', translation: 'fechar', praeteritum: 'machte zu', partizipII: 'zugemacht', auxiliary: 'haben', example: 'Er hat die Tür zugemacht.', level: 'A1', isSeparable: true, prefix: 'zu', separatedForm: 'macht ... zu', separableExample: 'Macht bitte das Fenster zu!' },
  { id: 'aufräumen-a1', infinitive: 'aufräumen', translation: 'arrumar, organizar', praeteritum: 'räumte auf', partizipII: 'aufgeräumt', auxiliary: 'haben', example: 'Ich habe mein Zimmer aufgeräumt.', level: 'A1', isSeparable: true, prefix: 'auf', separatedForm: 'räumt ... auf', separableExample: 'Ich räume am Wochenende die Wohnung auf.' },
  { id: 'einladen-a2', infinitive: 'einladen', translation: 'convidar', praeteritum: 'lud ein', partizipII: 'eingeladen', auxiliary: 'haben', example: 'Sie hat mich zu ihrer Party eingeladen.', level: 'A2', isSeparable: true, prefix: 'ein', separatedForm: 'lädt ... ein', separableExample: 'Ich lade dich zu meinem Geburtstag ein.' },
  { id: 'vorbereiten-b1', infinitive: 'vorbereiten', translation: 'preparar', praeteritum: 'bereitete vor', partizipII: 'vorbereitet', auxiliary: 'haben', example: 'Ich habe mich gut auf die Prüfung vorbereitet.', level: 'B1', isSeparable: true, prefix: 'vor', separatedForm: 'bereitet ... vor', separableExample: 'Die Lehrerin bereitet den Unterricht vor.' },
  { id: 'nachdenken-b1', infinitive: 'nachdenken', translation: 'refletir, pensar', praeteritum: 'dachte nach', partizipII: 'nachgedacht', auxiliary: 'haben', example: 'Ich habe lange darüber nachgedacht.', level: 'B1', isSeparable: true, prefix: 'nach', separatedForm: 'denkt ... nach', separableExample: 'Er denkt oft über die Zukunft nach.' },
  { id: 'umziehen-a2', infinitive: 'umziehen', translation: 'mudar de casa', praeteritum: 'zog um', partizipII: 'umgezogen', auxiliary: 'sein', example: 'Wir sind letzten Monat umgezogen.', level: 'A2', isSeparable: true, prefix: 'um', separatedForm: 'zieht ... um', separableExample: 'Wir ziehen nächste Woche nach Berlin um.' },
  { id: 'aufmachen-a1', infinitive: 'aufmachen', translation: 'abrir', praeteritum: 'machte auf', partizipII: 'aufgemacht', auxiliary: 'haben', example: 'Können Sie bitte das Fenster aufmachen?', level: 'A1', isSeparable: true, prefix: 'auf', separatedForm: 'macht ... auf', separableExample: 'Ich mache morgens immer das Fenster auf.' },
  { id: 'anziehen-a2', infinitive: 'anziehen', translation: 'vestir', praeteritum: 'zog an', partizipII: 'angezogen', auxiliary: 'haben', example: 'Er hat sich warm angezogen.', level: 'A2', isSeparable: true, prefix: 'an', separatedForm: 'zieht ... an', separableExample: 'Er zieht eine dicke Jacke an.' },
  { id: 'abholen-a1', infinitive: 'abholen', translation: 'buscar (alguém/algo)', praeteritum: 'holte ab', partizipII: 'abgeholt', auxiliary: 'haben', example: 'Ich habe dich vom Bahnhof abgeholt.', level: 'A1', isSeparable: true, prefix: 'ab', separatedForm: 'holt ... ab', separableExample: 'Ich hole dich um acht Uhr vom Bahnhof ab.' },
  { id: 'einschlafen-a2', infinitive: 'einschlafen', translation: 'adormecer', praeteritum: 'schlief ein', partizipII: 'eingeschlafen', auxiliary: 'sein', example: 'Das Baby ist schnell eingeschlafen.', level: 'A2', isSeparable: true, prefix: 'ein', separatedForm: 'schläft ... ein', separableExample: 'Das Kind schläft nach zehn Minuten ein.' },
  { id: 'vorhaben-b1', infinitive: 'vorhaben', translation: 'pretender, planejar', praeteritum: 'hatte vor', partizipII: 'vorgehabt', auxiliary: 'haben', example: 'Wir haben für heute Abend viel vorgehabt.', level: 'B1', isSeparable: true, prefix: 'vor', separatedForm: 'hat ... vor', separableExample: 'Was hast du für das Wochenende vor?' },
  { id: 'weitermachen-b1', infinitive: 'weitermachen', translation: 'continuar', praeteritum: 'machte weiter', partizipII: 'weitergemacht', auxiliary: 'haben', example: 'Wir müssen mit dem Projekt weitermachen.', level: 'B1', isSeparable: true, prefix: 'weiter', separatedForm: 'macht ... weiter', separableExample: 'Bitte macht mit der Übung weiter.' }
];
