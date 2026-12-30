# Your first DocRescue change

Start with [unassigned first issues](https://github.com/kardoonIN/DocRescue/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22%20no%3Aassignee). Check the conversation and linked pull requests before starting. If you plan to work on one, leave a short note explaining your approach so others can avoid duplicating it.

## Try the app

Open index.html in Edge or Chrome. Select **Try a damaged sample**. Look for the two lines of garden notes and a warning about incomplete recovery. Start over should clear the result.

- index.html and style.css define the interface.
- app.js handles file selection, warnings, preview and downloads.
- recovery.js reads ZIP records and extracts XML text.
- tests/recovery.test.cjs runs browser tests using synthetic files.

## Make a change

Fork the repository, clone your fork and create a branch. From the repository folder with Node.js 24 or newer, run:

    npm ci
    npx playwright install chromium
    npm test

To reproduce an issue without a real document, add a test next to similar cases. For example, the existing helpers build a tiny Word file with a missing ZIP index:

    test("recover invented text", async () => {
      assert.equal(await read(part(xml("Blue kite"))), "Blue kite");
    });

Adapt this example to show the bug. Run your test before and after the fix, then run the whole suite. Keep the offline app self-contained. Document text must stay on the device.

## Send a pull request

Target kardoonIN/DocRescue main. Link the issue, describe the user-visible change and include the test result and browser used. Keep unrelated edits out of the diff.

## Report a problem without sharing documents

[Open an issue](https://github.com/kardoonIN/DocRescue/issues/new) with the browser version, format, steps and expected and actual behavior. Use invented text only. Never attach private files, recovered content or identifying screenshots.
