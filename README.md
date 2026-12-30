# DocRescue

Recover readable text from damaged Word documents in your browser. Works offline, with no uploads, accounts or runtime dependencies.

[Download DocRescue for desktop browsers](https://github.com/kardoonIN/DocRescue/releases/latest/download/DocRescue.zip) · [Report a problem](https://github.com/kardoonIN/DocRescue/issues)

## Start in a minute

1. Extract the entire ZIP. Keep the files together.
2. Open **index.html** in a current desktop Chrome or Edge browser.
3. Select **Try a damaged sample** or drop a copy of a .docx file onto the page.
4. Review the preview, then save the recovered text and optional recovery report.

The app reads the selected file in memory. It never writes back to the original. Start over clears the preview. Saved downloads remain on your device.

## What can be recovered?

| Damage | Behavior |
| --- | --- |
| Missing ZIP directory | Scan local records with usable size fields |
| Truncated Word XML | Attempt to salvage complete paragraphs |
| Damaged main document | Check headers, footers, footnotes and endnotes independently |
| Incorrect checksum | Flag the affected part for review |

DocRescue exports UTF-8 plain text. It does not rebuild a Word file or recover layout, images, passwords or missing bytes. Table cells appear as paragraphs. Text may include hidden or revised content, so check the output before sharing. A checksum match covers a single part and cannot prove the document is complete or authentic.

Supported input is UTF-8 WordprocessingML in stored or deflated ZIP entries. Encrypted files, binary .doc, ZIP64, nonstandard part paths and severely damaged compressed streams may yield no text. Limits are 64 MiB input, 12 MiB of decoded XML, 64 matching records and 500,000 XML markup openings per part. Large files can briefly slow the tab. Use trusted documents only.

## Development

Use Node.js 24 or newer. Test dependencies are separate from the offline app.

    npm ci
    npx playwright install chromium
    npm test

To use installed Microsoft Edge, set EDGE=1 before running the tests. Tests create synthetic documents and check that the page makes no network requests.

## Contributing

Please report the browser version, failure message and steps using invented text. Never attach private or sensitive files. For a recovery change, add a generated fixture and a test showing what survives and what must be flagged. Run the browser suite before sending a pull request. Keep the offline app free of remote resources.

MIT licensed.
