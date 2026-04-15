export default async function decorate(block) {
  const rows = [...block.children];

  // Create a grid container
  const grid = document.createElement('div');

  rows.forEach((row) => {
    const cells = [...row.children];
    // Cell 0: image, Cell 1: text (h3 + link)
    const imageCell = cells[0];
    const textCell = cells[1];

    const card = document.createElement('a');
    card.className = 'card';

    // Extract image
    const img = imageCell?.querySelector('img');
    if (img) {
      const imageDiv = document.createElement('div');
      imageDiv.className = 'card-image';
      const picture = imageCell.querySelector('picture');
      if (picture) {
        imageDiv.appendChild(picture);
      } else {
        imageDiv.appendChild(img);
      }
      card.appendChild(imageDiv);
    }

    // Extract heading and link
    const heading = textCell?.querySelector('h3');
    const link = textCell?.querySelector('a');

    // Set card href from the link
    if (link) {
      card.href = link.href;
    }

    // Card body with accent bar and heading
    const body = document.createElement('div');
    body.className = 'card-body';

    const accentBar = document.createElement('span');
    accentBar.className = 'accent-bar';
    body.appendChild(accentBar);

    if (heading) {
      const h3 = document.createElement('h3');
      h3.textContent = heading.textContent;
      body.appendChild(h3);
    }

    card.appendChild(body);

    // Card footer with View button
    const footer = document.createElement('div');
    footer.className = 'card-footer';
    const viewLink = document.createElement('a');
    viewLink.textContent = 'View';
    viewLink.href = link ? link.href : '#';
    footer.appendChild(viewLink);
    card.appendChild(footer);

    grid.appendChild(card);
  });

  block.textContent = '';
  block.appendChild(grid);
}
