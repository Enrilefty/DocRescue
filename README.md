# DocRescue

Recover readable text from damaged Word, PowerPoint and OpenDocument files in your browser. Works offline, with no uploads, accounts or runtime dependencies.

[Try the sample in your browser](https://kardoonin.github.io/DocRescue/) · [Download DocRescue for desktop browsers](https://github.com/kardoonIN/DocRescue/releases/latest/download/DocRescue.zip) · [Report a problem](https://github.com/kardoonIN/DocRescue/issues)

## Start in a minute

1. Extract the entire ZIP. Keep the files together.
2. Open **index.html** in a current desktop Chrome or Edge browser.
3. Select **Try a damaged sample** or drop a copy of your file onto the page.
4. Review the preview, then save the recovered text and optional recovery report.

The app reads the selected file in memory. It never writes back to the original. Start over clears the preview. Saved downloads remain on your device.

## What changed in 1.1.2

When only one PowerPoint slide survives, the preview and the saved text now include its source path, for example `ppt/slides/slide7.xml`. The number identifies the file inside the archive. The slide may have appeared in a different position during the presentation.

## Supported files

| Format | Text sources |
| --- | --- |
| Word (.docx) | Body, table cells, headers, footers, footnotes and endnotes |
| PowerPoint (.pptx) | Slide text in slide file number order, excluding separate notes files |
| OpenDocument Text (.odt) | Headings, paragraphs and inline spans in content.xml |
| OpenDocument Presentation (.odp) | Paragraphs in content.xml, possibly including notes |

The online version downloads the app from GitHub Pages. File processing and export stay in your browser. For fully offline use, download the ZIP before opening documents. No analytics or external scripts are included.

## What can be recovered?

| Damage | Behavior |
| --- | --- |
| Missing ZIP directory | Scan local records with usable size fields |
| Truncated XML | Attempt to salvage complete paragraphs |
| Damaged main document | Check headers, footers, footnotes and endnotes independently |
| Incorrect checksum | Flag the affected part for review |

DocRescue exports UTF-8 plain text. It does not rebuild an Office file or recover layout, images, passwords or missing bytes. Table cells appear as paragraphs. Text may include hidden or revised content, so check the output before sharing. A checksum match covers a single part and cannot prove the document is complete or authentic.

DocRescue reads UTF-8 Office XML and UTF-16 Office XML with a byte order mark in stored or deflated ZIP entries. Encrypted files, binary .doc or .ppt, ZIP64, nonstandard part paths and severely damaged compressed streams may yield no text. Limits are 64 MiB input, 12 MiB of decoded XML, 64 matching records and 500,000 XML markup openings per part. Large files can briefly slow the tab. Use trusted documents only.

## Development

Use Node.js 24 or newer. Test dependencies are separate from the offline app.

    npm ci
    npx playwright install chromium
    npm test

To use installed Microsoft Edge, set EDGE=1 before running the tests. Tests create synthetic documents and check that the page makes no network requests.

## Contributing

[Find an open first issue](https://github.com/kardoonIN/DocRescue/issues?q=is%3Aissue%20is%3Aopen%20label%3A%22good%20first%20issue%22%20no%3Aassignee) · [Walk through your first change](CONTRIBUTING.md)

You can also help without coding. Try the damaged sample, then tell us which warning was unclear and what you expected it to say. Keep private documents and their contents out of reports.

Please report the browser version, failure message and steps using invented text. Never attach private or sensitive files. For a recovery change, add a generated fixture and a test showing what survives and what must be flagged. Run the browser suite before sending a pull request. Keep the offline app free of remote resources.

MIT licensed.
