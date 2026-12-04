# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Course website for AIAP (AI accelerated programming), Astro + Starlight, all content in Swedish `.mdx` under `src/content/docs/`. Modelled on `dbwebb-jsux.github.io`.

## Commands

- `npm run dev` – dev server
- `npm run build` – production build (also the only check; there is no linter or test suite)

## Notes

- The sidebar in `astro.config.mjs` is the source of truth for page order; add new pages there.
- In `.mdx`, comments must be `{/* ... */}`; HTML `<!-- -->` comments break the build.
- Unfinished spots are marked `{/* TODO: ... */}` and have a matching entry in `../QUESTIONS.md`.
- Course structure: students start on the website (part 0: `del0`, `del0/setup`, `del0/forsta-sessionen`, `del0/in-i-harnessen`) and assume no prior terminal, git or agent experience (15 hp programming). From part 1 the course runs in the student's harness, led by the course agents (mentor, client, saboteur) defined as skills in the starter repos and described in `kunskap/agenter`. `del1`–`del3` are mission overviews; `uppgifter/del1`–`3` hold the requirements. The agents never grade.
- The mentor skill links to site URLs (`uppgifter/del1`, `kunskap/*`, `del0/harness`); do not rename those pages without updating the starters.
- `src/styles/custom.css` has the page components: `span.where.web|harness|human` (location badge), `ol.path` (numbered route), `div.cast` (agent cards), `blockquote.say` (text to type to the agent).
- Student starter repos (`../aiap-part1-hobby`, `../aiap-part2-webapp`, `../aiap-part3-critical`) are referenced from `del1`–`del3`; keep them consistent. Part 0 has no starter repo, but its last step forks the part 1 starter.
- Do not add the jsux anti-AI mechanisms (hidden prompt, agent-policy CI); AI use is required in this course.
