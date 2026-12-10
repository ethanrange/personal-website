---
title: "Academia"
# Browser tab / search result title.
seoTitle: "Academia – Ethan Range"
description: "PLACEHOLDER: academia page description (about 150 characters)."
# Optional line under the page heading. Delete to hide.
lead: "PLACEHOLDER: optional intro line"

# "Publications and talks": each paper or talk is its own file in this folder,
# listed newest first (by "date"). Copy safe-pattern-generation.md to add one.
# Individual pages are not generated.

# "Conference organising": rows in the same layout as the Career page.
# Delete the whole list to hide the section.
#   date:     free text, e.g. "2024", "2023 – present"
#   title:    conference or organisation, e.g. "ICFP 2024"
#   location: optional, shown under the date, e.g. "Lisbon, PT"
#   subtitle: your role
#   details:  optional one-line summary (Markdown allowed)
#   url:      optional: makes the title a link (e.g. the conference site)
#   links:    optional small links under the summary
organising:
  - date: "2024"
    location: "Milan, IT"
    title: "ICFP 2024"
    url: "https://icfp24.sigplan.org/committee/icfp-2024-organizing-committee"
    subtitle: "Video Co-Chair, Organising Committee"
    details: "PLACEHOLDER: one-line summary"
  - date: "2024"
    location: "Copenhagen, DK"
    title: "PLDI 2024"
    url: "https://pldi24.sigplan.org/committee/pldi-2024-av-committee"
    subtitle: "AV Committee"
    details: "PLACEHOLDER: one-line summary"
  - date: "2023 – present"
    title: "ACM SIGPLAN"
    subtitle: "Organising Committee"
    details: "PLACEHOLDER: one-line summary"

cascade:
  build:
    render: never
    list: always
  target:
    kind: page
---
