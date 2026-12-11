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

# "Service": one line per role (organising, volunteering, reviewing...), e.g.
#   ICFP 2024 – Video Co-Chair, Organising Committee · Milan, IT, 2024
# Delete the whole list to hide the section.
#   title:    conference or organisation, e.g. "ICFP 2024"
#   role:     your role
#   location: optional, e.g. "Lisbon, PT"
#   date:     free text, e.g. "2024", "2023 – present"
#   url:      optional: makes the title a link (e.g. the committee page)
#   details:  optional summary on a second line (Markdown allowed)
service:
  - date: "2024"
    location: "Milan, IT"
    title: "ICFP 2024"
    url: "https://icfp24.sigplan.org/committee/icfp-2024-organizing-committee"
    role: "Video Co-Chair, Organising Committee"
  - date: "2024"
    location: "Copenhagen, DK"
    title: "PLDI 2024"
    url: "https://pldi24.sigplan.org/committee/pldi-2024-av-committee"
    role: "AV Committee"
  - date: "2023"
    location: "Seattle, US"
    title: "ICFP 2023"
    url: "https://icfp23.sigplan.org/track/icfp-2023-volunteers"
    role: "Student Volunteer"

cascade:
  build:
    render: never
    list: always
  target:
    kind: page
---
