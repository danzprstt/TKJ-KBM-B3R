// Penampil isi materi tanpa dependensi. Format yang didukung:
//   ## Subjudul
//   - item daftar          1. item daftar bernomor
//   `kode satu baris`
//   ``` blok perintah ```
// Semua teks dirender lewat React, jadi aman dari HTML yang disisipkan.

const isBullet = (line) => line.startsWith("- ");
const isNumbered = (line) => /^\d+\.\s/.test(line);
const isFence = (line) => line.trim().startsWith("```");

function parse(text) {
  const lines = String(text ?? "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (isFence(line)) {
      const code = [];
      i += 1;
      while (i < lines.length && !isFence(lines[i])) {
        code.push(lines[i]);
        i += 1;
      }
      i += 1; // lewati penutup
      blocks.push({ type: "code", text: code.join("\n") });
      continue;
    }

    if (line.trim() === "") {
      i += 1;
      continue;
    }

    if (line.startsWith("## ")) {
      blocks.push({ type: "h", text: line.slice(3).trim() });
      i += 1;
      continue;
    }

    if (isBullet(line)) {
      const items = [];
      while (i < lines.length && isBullet(lines[i])) {
        items.push(lines[i].slice(2));
        i += 1;
      }
      blocks.push({ type: "ul", items });
      continue;
    }

    if (isNumbered(line)) {
      const items = [];
      while (i < lines.length && isNumbered(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s/, ""));
        i += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }

    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !isFence(lines[i]) &&
      !lines[i].startsWith("## ") &&
      !isBullet(lines[i]) &&
      !isNumbered(lines[i])
    ) {
      para.push(lines[i]);
      i += 1;
    }
    blocks.push({ type: "p", text: para.join(" ") });
  }

  return blocks;
}

function Inline({ text }) {
  return text.split(/(`[^`]+`)/).map((part, i) =>
    part.length > 2 && part.startsWith("`") && part.endsWith("`") ? (
      <code key={i}>{part.slice(1, -1)}</code>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export default function Content({ text }) {
  const blocks = parse(text);
  if (blocks.length === 0) {
    return <p className="hint">Isi materi ini belum ditulis.</p>;
  }
  return (
    <div className="prose">
      {blocks.map((b, i) => {
        if (b.type === "h") return <h3 key={i}>{b.text}</h3>;
        if (b.type === "ul" || b.type === "ol") {
          const List = b.type === "ul" ? "ul" : "ol";
          return (
            <List key={i}>
              {b.items.map((item, j) => (
                <li key={j}>
                  <Inline text={item} />
                </li>
              ))}
            </List>
          );
        }
        if (b.type === "code") {
          return (
            <pre key={i} className="code-block" tabIndex={0}>
              <code>{b.text}</code>
            </pre>
          );
        }
        return (
          <p key={i}>
            <Inline text={b.text} />
          </p>
        );
      })}
    </div>
  );
}
