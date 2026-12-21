// Academic / Research Engineering CV — single-column, monochrome, ATS-safe.
// Built from src/data/* via scripts/build-cv-pdf.mjs so the PDF never drifts from the website.
// Run: `npm run cv`

#let data = json(sys.inputs.at("data", default: "cv-data.json"))
#let show-photo = sys.inputs.at("photo", default: "false") == "true"
#let photo-path = sys.inputs.at("photoPath", default: "/public/img/cv-portrait.jpg")

// Palette: monochrome dark ink, balanced secondary charcoal, subtle slate-navy links (prints dark on B&W).
#let ink = rgb("#111317")
#let sub = rgb("#3c4048")
#let mute = rgb("#5a5e66")
#let rule-color = rgb("#cfd2d8")
#let link-color = rgb("#1d3b66")

#set document(
  title: data.author + " — Curriculum Vitae",
  author: data.author,
  keywords: data.keywords,
)

#set page(
  paper: "a4",
  margin: (top: 15mm, bottom: 16mm, left: 18mm, right: 18mm),
  footer-descent: 6.5mm,
  footer: context {
    set text(size: 8.2pt, fill: mute)
    grid(
      columns: (1fr, auto),
      align: (left, right),
      [#data.author #h(0.4em)·#h(0.4em) Curriculum Vitae #h(0.4em)·#h(0.4em) Updated #data.updated],
      [Page #counter(page).display("1 / 1", both: true)],
    )
  },
)

// Libertinus Serif is bundled with Typst (reproducible everywhere, zero external font setup in CI).
// Ligatures are disabled so every ATS extracts plain ASCII ("fi", "fl") reliably.
#set text(
  font: "Libertinus Serif",
  size: 9.8pt,
  fill: ink,
  lang: "en",
  ligatures: false,
)

#set par(
  leading: 0.55em,
  spacing: 0.8em,
  justify: false,
)

#let accent-link(url, label) = link(url, text(fill: link-color, label))

// Semantic level-1 headings: clean title case with crisp hairline rule underneath (no clunky bold small-caps).
#show heading.where(level: 1): it => {
  v(14pt, weak: true)
  block(sticky: true, below: 8pt)[
    #stack(
      spacing: 3.5pt,
      text(size: 11.2pt, weight: "bold", fill: ink, it.body),
      line(length: 100%, stroke: 0.55pt + rule-color),
    )
  ]
}

// Uniform-width date range: tabular digits + equal-width half-blocks where month is flush-left
// and year is flush-right, so left edges, start years, en-dashes, end months, and right edges all align.
#let format-date-part(part, side: "start") = {
  let clean = part.trim()
  let tokens = clean.split(" ")
  box(width: 3.85em)[
    #if tokens.len() == 2 {
      [#tokens.at(0) #h(1fr)#tokens.at(1)]
    } else if side == "start" {
      align(right, clean)
    } else {
      align(left, clean)
    }
  ]
}

#let format-dates(dates) = {
  set text(size: 8.9pt, fill: mute, number-width: "tabular")
  if dates.contains(" – ") {
    let parts = dates.split(" – ")
    grid(
      columns: (3.85em, 0.85em, 3.85em),
      align: (left, center, left),
      format-date-part(parts.at(0), side: "start"),
      [–],
      format-date-part(parts.at(1), side: "end"),
    )
  } else {
    dates
  }
}

// Harmonic single-row entry header: bold title + matched italic institution on left, aligned dates on right.
#let entry(title, place: none, dates: "", body: none) = {
  let header = grid(
    columns: (1fr, auto),
    column-gutter: 12pt,
    align: (left + top, right + top),
    [
      #text(size: 9.8pt, weight: "bold", fill: ink, title)#if place != none and place != "" [#text(size: 9.8pt, fill: sub)[, ]#text(size: 9.8pt, style: "italic", fill: sub, place)]
    ],
    format-dates(dates),
  )
  block(breakable: false, below: if body != none { 11pt } else { 6.5pt })[
    #if body != none {
      stack(spacing: 5pt, header, body)
    } else {
      header
    }
  ]
}

// Single semantic bullet list: 0.78em (~7.3pt) item gap is clearly wider than 0.55em (~5.1pt) wrapped-line leading.
#let bullets(items) = {
  if items.len() > 0 {
    list(
      marker: text(fill: mute, "–"),
      indent: 0.3em,
      body-indent: 0.55em,
      spacing: 0.78em,
      ..items,
    )
  }
}

// Highlight the CV owner's name in publication author lists.
#let format-authors(authors-str) = {
  let parts = authors-str.split(", ")
  for (i, name) in parts.enumerate() {
    if i > 0 [, ]
    if name.contains("Hennhöfer") or name.contains("Hennhoefer") {
      strong(name)
    } else {
      name
    }
  }
}

// Crisp monochrome vector icons (matching the website's marks) rendered as pure PDF paths — 100% ATS-safe.
#let icon-paths = (
  email: ("M.5 4.5h23v15H.5ZM2 6v12h20V6ZM2 6l10 7 10-7v1.8l-10 7-10-7Z", "evenodd"),
  web: ("M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm6.9 6h-3.1a14.4 14.4 0 0 0-1.4-3.6A8.03 8.03 0 0 1 18.9 8ZM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96ZM4.26 14A7.9 7.9 0 0 1 4 12c0-.69.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2H4.26Zm.84 2h3.1c.32 1.25.78 2.45 1.4 3.56A7.99 7.99 0 0 1 5.1 16Zm3.1-8H5.1a7.99 7.99 0 0 1 4.5-3.56A14.4 14.4 0 0 0 8.2 8ZM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96ZM14.34 14H9.66c-.09-.66-.16-1.32-.16-2s.07-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2Zm.25 5.56c.62-1.11 1.08-2.31 1.4-3.56h3.1a8.03 8.03 0 0 1-4.5 3.56ZM16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38Z", "nonzero"),
)

#let platform-icon(name) = {
  let (d, rule) = icon-paths.at(name)
  let svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='#4a5568' fill-rule='" + rule + "' d='" + d + "'/></svg>"
  box(baseline: 16%, image(bytes(svg), width: 0.92em, height: 0.92em, alt: ""))
}

#let contact-item(item) = {
  let content = [#platform-icon(item.icon)#h(0.32em)#text(fill: link-color, item.text)]
  if item.href != none { link(item.href, content) } else { content }
}

#let contact-block = {
  set par(leading: 0.62em)
  text(size: 8.8pt)[
    #for (i, item) in data.contact.enumerate() {
      if i > 0 { text(fill: mute)[#h(0.55em)·#h(0.55em)] }
      contact-item(item)
    }
  ]
}

// ── Header (adaptive: left-aligned + top-right portrait when photo=true, centered symmetrical when photo=false) ──
#if show-photo {
  grid(
    columns: (1fr, auto),
    column-gutter: 14pt,
    align: (left + horizon, right + horizon),
    stack(
      spacing: 5pt,
      text(size: 20.5pt, weight: "bold", tracking: 0.01em, data.author),
      text(size: 10pt, fill: sub)[#data.headline #h(0.4em)·#h(0.4em) #data.location],
      8pt,
      contact-block,
      11pt,
      text(size: 9.5pt, fill: ink, data.summary),
    ),
    box(
      radius: 50%,
      clip: true,
      stroke: 0.4pt + rule-color,
      image(photo-path, width: 23.5mm, height: 23.5mm, fit: "cover", alt: ""),
    ),
  )
} else {
  align(center, stack(
    spacing: 5pt,
    text(size: 20.5pt, weight: "bold", tracking: 0.01em, data.author),
    text(size: 10pt, fill: sub)[#data.headline #h(0.4em)·#h(0.4em) #data.location],
    8pt,
    contact-block,
  ))
}

// With the photo, the summary sits beside the portrait so the header stays as compact as the centered one.
#if not show-photo {
  v(11pt, weak: true)
  text(size: 9.5pt, fill: ink, data.summary)
}

// ── Experience ─────────────────────────────────────────────────────────────────
= Experience
#for item in data.experience {
  entry(
    item.title,
    place: item.place,
    dates: item.dates,
    body: if item.lines.len() > 0 {
      set text(size: 9.3pt)
      bullets(item.lines)
    },
  )
}

// ── Education ──────────────────────────────────────────────────────────────────
= Education
#for item in data.education {
  entry(
    item.title,
    place: item.place,
    dates: item.dates,
    body: if item.thesis != none {
      text(size: 9.3pt)[
        #if item.grade != none [#text(fill: mute)[Grade:] #item.grade (German scale) #text(fill: mute)[·] ]#text(fill: mute)[#item.thesis.label:] #item.thesis.title#if item.thesis.grade != none [ (#item.thesis.grade)]
      ]
    },
  )
}

// ── Publications ───────────────────────────────────────────────────────────────
= Publications
#let pub-count = data.publications.len()
#for (i, pub) in data.publications.enumerate() {
  let num = pub-count - i
  block(breakable: false, below: 9.5pt)[
    #grid(
      columns: (1.8em, 1fr),
      column-gutter: 4pt,
      align: (left + top, left + top),
      text(size: 8.9pt, fill: mute)[[#num]],
      stack(
        spacing: 5.5pt,
        // A title too long for one line breaks after its colon (title / subtitle),
        // so it never wraps with only one or two words spilling onto the second line.
        layout(size => {
          set par(leading: 0.48em)
          let style = (size: 9.6pt, weight: "bold", fill: ink)
          let title = pub.title
          if measure(text(..style, title)).width > size.width and title.contains(": ") {
            let parts = title.split(": ")
            title = [#parts.first():#linebreak()#parts.slice(1).join(": ")]
          }
          link(pub.url, text(..style, title))
        }),
        // The year follows the venue inline, citation style, so titles can use the full width.
        text(size: 9.2pt)[
          #format-authors(pub.authors).
          #emph(pub.venue), #str(pub.year).#if pub.talk != none [ #text(fill: sub)[#pub.talk.]]
          #h(0.35em)#text(size: 8.7pt)[[#accent-link(pub.url, pub.linkLabel)]]
        ],
      ),
    )
  ]
}

// ── Teaching ───────────────────────────────────────────────────────────────────
= Teaching
#for item in data.teaching {
  entry(
    item.title,
    place: item.place,
    dates: item.dates,
    body: if item.courses.len() > 0 {
      set text(size: 9.3pt)
      bullets(item.courses.map(c => [#strong(c.title + ":") #c.content]))
    } else if item.lines.len() > 0 {
      text(size: 9.3pt, item.lines.join(" · "))
    },
  )
}

// ── Projects ───────────────────────────────────────────────────────────────────
= Projects
#for proj in data.software {
  let header = grid(
    columns: (1fr, auto),
    column-gutter: 12pt,
    align: (left + top, right + top),
    [
      #link(proj.url, text(size: 9.8pt, weight: "bold", fill: ink, proj.name))#if proj.stack != none and proj.stack != "" [#text(size: 9.8pt, fill: sub)[, ]#text(size: 9.3pt, style: "italic", fill: sub, proj.stack)]
    ],
    if proj.year != none { text(size: 8.9pt, fill: mute, number-width: "tabular", str(proj.year)) },
  )
  block(breakable: false, below: 11pt)[
    #stack(
      spacing: 5pt,
      header,
      {
        set text(size: 9.3pt)
        bullets(proj.bullets)
      },
    )
  ]
}

// ── Skills ─────────────────────────────────────────────────────────────────────
= Skills
#for skill in data.skills {
  block(breakable: false, below: 7pt)[
    #text(size: 9.3pt)[
      #strong(skill.area + ":") #skill.items.join(", ")
    ]
  ]
}
