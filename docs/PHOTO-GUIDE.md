# Add PreservDesk photos

Actual company photos and workflow screenshots have not been supplied yet. Empty gallery slots deliberately show placeholders rather than presenting stock or generated images as PreservDesk's team or completed work. The current hero is representative imagery; see `assets/images/CREDITS.md` for its source notes.

## Add an image

1. Put your approved image file in the relevant folder below. Use simple filenames such as `crew.jpg` or `ppw-review.png`.
2. Open `js/gallery-data.js`. Find the matching slot and fill in `src`, `alt`, and `caption`.
3. Open the site locally and check all three pages at phone and desktop widths. Confirm the image, crop, caption, and full-size view look correct.
4. Publish the updated HTML, CSS, JavaScript, and `assets/` files together to update the live site.

For example, update the existing `team` entry to:

```js
team: {
  src: './assets/images/team/crew.jpg',
  alt: 'PreservDesk team in our office',
  caption: 'Our North American operations team.'
}
```

Use wording that accurately describes your actual photo. `alt` describes what is visible for visitors using assistive technology; `caption` adds useful context. Leave `src: ''` to keep a slot as a placeholder. Do not use a local computer path such as `/Users/you/Pictures/crew.jpg`.

All three HTML files live in the same root folder, so use the same `./assets/images/...` relative paths for every page. The shared gallery data updates each occurrence of a slot without copying its settings into individual HTML files.

## Available slots

| Slot in `js/gallery-data.js` | Suggested folder          | What to add                                 |
| ---------------------------- | ------------------------- | ------------------------------------------- |
| `team`                       | `assets/images/team/`     | Your crew, operations team, or office       |
| `fieldWork`                  | `assets/images/work/`     | An approved photograph of actual field work |
| `workBefore`                 | `assets/images/work/`     | A property or task before the work          |
| `workAfter`                  | `assets/images/work/`     | The same property or task after the work    |
| `ppw`                        | `assets/images/workflow/` | An authorized PPW workflow screenshot       |
| `mcs360`                     | `assets/images/workflow/` | An authorized MCS360 workflow screenshot    |
| `bidPackage`                 | `assets/images/workflow/` | An approved bid-package example             |

Before-and-after photographs should show the same job and the same area, ideally from a similar viewpoint. Use actual approved work and identify its context accurately.

## Prepare useful, publishable images

- Use your own approved materials or images you have permission to publish. Confirm that photographed people and client materials may appear publicly.
- For PPW, MCS360, and bid-package examples, use only screenshots you are authorized to share. Remove private names, property addresses, client data, passwords, account IDs, and other sensitive details before adding the files to the repository.
- Platform screenshots illustrate your workflow. They do not establish a partnership, endorsement, certification, or affiliation with PPW or MCS360.
- Use JPEG or WebP for photos and PNG or WebP for screenshots. Keep text in screenshots readable; avoid uploading unnecessarily large originals. Remove embedded location metadata when it is not intended for publication.

There is no photo-upload feature on the public website. Add the image files to `assets/`, edit the shared data file, and publish the site again. A file selected on your own computer is not stored by the site or automatically made available to other visitors.
