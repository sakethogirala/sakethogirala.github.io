# Portfolio release QA

Run the GitHub Actions build commands locally from the release candidate.

```sh
npm ci
CI=true npm test -- --watchAll=false --runInBand --passWithNoTests
CI=true npm run build
```

Serve the production output over HTTP. Repeat these checks in a fresh browser session after the Pages cutover.

| Area | Verification |
| --- | --- |
| Layout | At 320, 768, and 1440 px, reach every section and check for horizontal overflow. Open the compact navigation by touch and keyboard. |
| Keyboard | Tab through navigation and section controls, checking visible focus. Use Enter or Space to expand coursework and every role. Open a case study, tab through it, then press Escape and confirm focus returns to the opener. |
| Project history | Open `/#portfolio/search-engine` directly. From the index, choose Mobile and open ScheduleSmart. Verify Back, Forward, and dismissal, including restoration of the filter and scroll position. |
| Motion and theme | Toggle the night-sky accent and theme. Repeat with reduced motion and check that the page scrolls without animation and the accent remains usable. |
| Media | Verify image loading and image alternatives. Check that the video posters appear without requesting the video, and that playback starts on demand. The two demos have silent audio tracks and visible text descriptions. |
| Résumé and contact | Open the PDF, download it, and verify the email action and professional link destinations. Check `/#contact` on a fresh load. |

The release candidate passed the local production build and Chrome QA at 320, 768, and 1440 px. The course-host checks confirmed the new EECS 203 and EECS 493 pages. Michigan CSE lists EECS 492 and EECS 497, but its site and LinkedIn denied direct automated requests in this environment. Verify those destinations manually during release QA.
