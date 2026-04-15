export default async function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    if (cells.length >= 2) {
      const textCell = cells[1];
      const link = textCell.querySelector('a');
      if (link) {
        const href = link.href;
        // Wrap the entire row in a link
        const cardLink = document.createElement('a');
        cardLink.href = href;
        cardLink.className = 'articles-card-link';
        // Remove the link paragraph from text content
        const linkP = link.closest('p');
        if (linkP) linkP.remove();
        // Wrap the row content
        while (row.firstChild) {
          cardLink.appendChild(row.firstChild);
        }
        row.appendChild(cardLink);
      }
    }
  });
}
