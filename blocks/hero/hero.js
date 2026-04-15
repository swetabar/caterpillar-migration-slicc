export default async function decorate(block) {
  const rows = [...block.children];
  if (rows.length === 0) return;

  const row = rows[0];
  const cells = [...row.children];

  // First cell = image, second cell = text content
  // The image cell becomes the background; restructure to position it absolutely
  if (cells.length >= 2) {
    const imageCell = cells[0];
    const textCell = cells[1];

    // Remove any wrapping <p> tags from the image (EDS decorateMain adds them)
    const pic = imageCell.querySelector('picture');
    if (pic && pic.parentElement.tagName === 'P') {
      pic.parentElement.replaceWith(pic);
    }

    // Ensure proper structure
    imageCell.classList.add('hero-image');
    textCell.classList.add('hero-content');
  }
}
