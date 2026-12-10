import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

const PAGE = { width: 595, height: 842 };
const LEFT = 30;
const RIGHT = 565;
const LABEL_END = 432;
const COLUMNS = {
  "few-words": { x: 440, width: 60 },
  "some-words": { x: 505, width: 60 },
};
const EXCLUDED = {
  "few-words": ["A-5"],
  "some-words": ["A-3", "B-11"],
};

const ink = rgb(0.13, 0.13, 0.13);
const muted = rgb(0.4, 0.4, 0.4);
const green = rgb(0.6, 0.65, 0.38);
const greenBand = rgb(0.71, 0.75, 0.52);
const fewColumn = rgb(0.85, 0.87, 0.74);
const someColumn = rgb(0.76, 0.8, 0.6);
const dark = rgb(0.2, 0.2, 0.2);
const white = rgb(1, 1, 1);
const softGray = rgb(0.95, 0.95, 0.93);

const AS_ROWS = [
  { subtitle: "Comunicación" },
  { code: "A-2", label: "Frecuencia de la vocalización espontánea dirigida a otros" },
  { code: "A-7", label: "Señalar" },
  { code: "A-8", label: "Gestos" },
  { subtitle: "Interacción social recíproca" },
  { code: "B-1", label: "Contacto visual inusual" },
  { code: "B-3", label: "Expresiones faciales dirigidas a otros" },
  {
    code: "B-4",
    label: "Integración de la mirada y otras conductas durante las iniciaciones sociales",
  },
  { code: "B-5", label: "Disfrute compartido durante la interacción" },
  { code: "B-9", label: "Mostrar" },
  { code: "B-10", label: "Iniciación espontánea de la atención conjunta" },
  { code: "B-11", label: "Respuesta a la atención conjunta" },
  { code: "B-12", label: "Características de las iniciaciones sociales" },
];

const CRR_ROWS = [
  { subtitle: "Comportamientos restringidos y repetitivos" },
  { code: "A-3", label: "Entonación de las vocalizaciones o verbalizaciones" },
  { code: "A-5", label: "Uso estereotipado o idiosincrásico de palabras o frases" },
  {
    code: "D-1",
    label: "Interés sensorial inusual en los materiales de juego o en las personas",
  },
  { code: "D-2", label: "Manierismos de manos y dedos y otros manierismos complejos" },
  {
    code: "D-4",
    label: "Intereses inusualmente repetitivos o comportamientos estereotipados",
  },
];

const doc = await PDFDocument.create();
doc.setTitle("ADOS-2 Algoritmos Módulo 1");
const page = doc.addPage([PAGE.width, PAGE.height]);
const regular = await doc.embedFont(StandardFonts.Helvetica);
const bold = await doc.embedFont(StandardFonts.HelveticaBold);
const boldItalic = await doc.embedFont(StandardFonts.HelveticaBoldOblique);

const fields = {};

function text(value, x, y, { font = regular, size = 8.5, color = ink } = {}) {
  page.drawText(value, { x, y, size, font, color });
}

function textRight(value, xEnd, y, options = {}) {
  const font = options.font ?? regular;
  const size = options.size ?? 8.5;
  text(value, xEnd - font.widthOfTextAtSize(value, size), y, options);
}

function textCenter(value, cx, y, options = {}) {
  const font = options.font ?? regular;
  const size = options.size ?? 8.5;
  text(value, cx - font.widthOfTextAtSize(value, size) / 2, y, options);
}

function line(x1, x2, y, { color = muted, thickness = 0.5, dash } = {}) {
  page.drawLine({
    start: { x: x1, y },
    end: { x: x2, y },
    thickness,
    color,
    dashArray: dash,
  });
}

function rect(x, y, width, height, options) {
  page.drawRectangle({ x, y, width, height, ...options });
}

function scoreBox(column, centerY) {
  const { x, width } = COLUMNS[column];
  rect(x + 10, centerY - 7, width - 20, 14, {
    color: white,
    borderColor: rgb(0.62, 0.66, 0.45),
    borderWidth: 0.6,
  });
}

function addScoreField(key, column, centerY) {
  const { x, width } = COLUMNS[column];
  fields[key] = {
    type: "point",
    x: x + width / 2,
    y: Math.round((centerY - 3.5) * 10) / 10,
    fontSize: 10,
    align: "center",
  };
}

text("ADOS-2", LEFT, 796, { font: bold, size: 26, color: green });
textRight("Módulo 1", RIGHT, 798, { font: bold, size: 20, color: ink });
textRight("Algoritmos ", RIGHT - bold.widthOfTextAtSize("Módulo 1", 20), 798, {
  font: regular,
  size: 20,
  color: green,
});
textRight("Pre-verbal / Palabras sueltas", RIGHT, 782, {
  size: 8.5,
  color: muted,
});

rect(LEFT, 696, RIGHT - LEFT, 74, {
  borderColor: green,
  borderWidth: 1,
});
text("Identificación:", 40, 752);
line(103, 440, 750);
fields["subject.identification"] = {
  type: "text",
  x: 105,
  y: 748,
  width: 333,
  height: 14,
  fontSize: 10,
  align: "left",
};
text("Sexo:", 452, 752);
text("Varón", 476, 752);
rect(502, 750, 8, 8, { borderColor: ink, borderWidth: 0.6 });
text("Mujer", 518, 752);
rect(543, 750, 8, 8, { borderColor: ink, borderWidth: 0.6 });
fields["subject.sex.varon"] = { type: "check", x: 506, y: 754, radius: 5 };
fields["subject.sex.mujer"] = { type: "check", x: 547, y: 754, radius: 5 };

text("Fecha de nacimiento:", 40, 731);
line(128, 290, 729);
text("Fecha de evaluación:", 300, 731);
line(386, 555, 729);
text("Edad cronológica:", 40, 710);
line(114, 290, 708);
text("Examinador:", 300, 710);
line(352, 555, 708);

text("CONVERSIÓN DE LOS CÓDIGOS A PUNTUACIONES DE ALGORITMO", LEFT, 676, {
  font: bold,
  size: 8,
});
text("0 y 1 se mantienen  ·  2 y 3 puntúan 2  ·  7, 8 y 9 puntúan 0", LEFT, 664, {
  size: 8,
  color: muted,
});

const columnsTop = 690;
const columnsBottom = 187;
rect(COLUMNS["few-words"].x, columnsBottom, 60, columnsTop - columnsBottom, {
  color: fewColumn,
});
rect(COLUMNS["some-words"].x, columnsBottom, 60, columnsTop - columnsBottom, {
  color: someColumn,
});

const headers = {
  "few-words": ["POCAS", "PALABRAS", "O NINGUNA", "A1 = 3 o 4"],
  "some-words": ["ALGUNAS", "PALABRAS", "", "A1 = 0, 1 o 2"],
};
for (const [column, lines] of Object.entries(headers)) {
  const cx = COLUMNS[column].x + 30;
  lines.forEach((value, index) => {
    if (!value) return;
    const isRule = index === lines.length - 1;
    textCenter(value, cx, 676 - index * 9 - (isRule ? 3 : 0), {
      font: isRule ? regular : bold,
      size: isRule ? 6.5 : 7,
    });
  });
}

function drawRows(rows, startY) {
  let y = startY;
  for (const row of rows) {
    if (row.subtitle) {
      text(row.subtitle, LEFT, y, { font: boldItalic, size: 8.5 });
      y -= 15;
      continue;
    }
    const code = `(${row.code})`;
    const labelWidth = regular.widthOfTextAtSize(row.label, 8.5);
    const codeWidth = regular.widthOfTextAtSize(code, 8.5);
    text(row.label, LEFT, y);
    textRight(code, LABEL_END, y);
    if (LEFT + labelWidth + 6 < LABEL_END - codeWidth - 4) {
      line(LEFT + labelWidth + 4, LABEL_END - codeWidth - 3, y + 1, {
        color: muted,
        thickness: 0.6,
        dash: [0.6, 1.8],
      });
    }
    const centerY = y + 3;
    for (const column of Object.keys(COLUMNS)) {
      if (EXCLUDED[column].includes(row.code)) continue;
      scoreBox(column, centerY);
      addScoreField(`scores.${row.code}.${column}`, column, centerY);
    }
    y -= 19;
  }
  return y;
}

function drawTotalBand(label, key, bottom, height, color, labelColor) {
  rect(LEFT, bottom, RIGHT - LEFT, height, { color });
  textRight(label, LABEL_END, bottom + height / 2 - 3.5, {
    font: bold,
    size: 9,
    color: labelColor,
  });
  const centerY = bottom + height / 2;
  for (const column of Object.keys(COLUMNS)) {
    scoreBox(column, centerY);
    addScoreField(`${key}.${column}`, column, centerY);
  }
}

text("Afectación social (AS)", LEFT, 628, { font: bold, size: 14 });
const afterAs = drawRows(AS_ROWS, 612);
drawTotalBand("TOTAL AS", "totals.as", afterAs - 8, 18, greenBand, white);

const crrTitleY = afterAs - 30;
text("Comportamiento restringido y repetitivo (CRR)", LEFT, crrTitleY, {
  font: bold,
  size: 14,
});
const afterCrr = drawRows(CRR_ROWS, crrTitleY - 16);
drawTotalBand("TOTAL CRR", "totals.crr", afterCrr - 8, 18, greenBand, white);
drawTotalBand(
  "PUNTUACIÓN TOTAL GLOBAL (AS + CRR)",
  "totals.asPlusCrr",
  columnsBottom,
  20,
  dark,
  white,
);

rect(LEFT, 52, RIGHT - LEFT, 116, { color: softGray });
text("CLASIFICACIÓN Y DIAGNÓSTICO", 40, 148, { font: bold, size: 9 });
text("Clasificación del ADOS-2:", 40, 126);
line(146, 380, 124);
fields["clasificacion"] = {
  type: "point",
  x: 149,
  y: 126.5,
  fontSize: 10,
  align: "left",
};
line(40, 380, 106);
text("Diagnóstico general:", 40, 88);
line(124, 380, 86);
line(40, 380, 70);

text("PUNTOS DE CORTE", 400, 148, { font: bold, size: 7.5 });
const cutoffs = [
  ["Pocas palabras o ninguna", "Autismo: 16 o más", "Espectro autista: 11 a 15"],
  ["Algunas palabras", "Autismo: 12 o más", "Espectro autista: 8 a 11"],
];
cutoffs.forEach(([title, autism, spectrum], index) => {
  const y = 132 - index * 34;
  text(title, 400, y, { font: bold, size: 7.5 });
  text(autism, 400, y - 10, { size: 7.5, color: muted });
  text(spectrum, 400, y - 20, { size: 7.5, color: muted });
});

writeFileSync(path.join(root, "data", "ADOS2-modulo1.pdf"), await doc.save());
writeFileSync(
  path.join(root, "data", "ados2-modulo1-pdf-fields.json"),
  `${JSON.stringify({ pageSize: PAGE, fields }, null, 2)}\n`,
);
console.log(`Fields: ${Object.keys(fields).length}`);
