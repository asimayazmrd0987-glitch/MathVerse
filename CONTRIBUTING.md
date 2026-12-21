# Working on MathVerse

To report a calculation issue, include the course, lab, preset, inputs, observed value and expected value. Show your calculation so someone else can reproduce it. For display issues, mention the browser and screen size.

## Keep the site portable

The scripts in `docs/index.html` share a classic browser script scope. Keep their load order. Use relative paths, local assets and no private credentials. The static folder must work both as a local file and below a repository URL.

Keep each numerical model independent of the DOM. For a new lesson, add a unique route and course entry after the existing IDs in `docs/v7-models.js`. Match the lab index to the controls, animation, drawing, Learn entry, English practice entry and corresponding Urdu content. Keep existing route names and numeric IDs stable to preserve old bookmarks and progress. Check the tab-specific layout rules in `app.js` and the renderer dispatch in `render.js`. Update the test count and course map when the lab count changes.

## Before submitting

1. Run `node --test`. Add a known numerical case for any new calculation.
2. Test the default and boundary inputs. Compare a simple case against a hand calculation.
3. Check keyboard navigation, phone width and a desktop view. Check that Play, Pause, Reset, focus mode and PNG export still work.
4. Open a direct lesson link, refresh, answer a practice question, and revisit the progress counter. Confirm that the app is usable with browser storage disabled.
5. Give credit and include redistribution terms for any new assets.

## Workbench changes

For the v14 tools, register each route in docs/studio.js and supply an English and Urdu learning cue. Keep user data out of HTML unless escaped. Test the controls and the model at the initial and final steps. Keep identifiers stable for saved experiments. Update tests/studio.test.cjs and check the standalone file with the browser offline. For changes to the cached files, check docs/sw.js and the versioned cache name.
