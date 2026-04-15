export default async function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    const cells = [...row.children];
    // Text cell is first, image cell is second - already in correct order
    // No additional DOM restructuring needed
  });
}
