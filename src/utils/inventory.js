export function getArtistInitials(profile) {
  return `${profile.firstName?.[0] ?? ''}${profile.lastName?.[0] ?? ''}`.toUpperCase();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function isDuplicateInventoryId({ inventoryNumber, artworks, excludeArtworkId }) {
  const normalized = inventoryNumber.trim().toUpperCase();

  return artworks.some(
    (artwork) =>
      artwork.id !== excludeArtworkId &&
      artwork.inventoryNumber.trim().toUpperCase() === normalized,
  );
}

export function getSuggestedInventoryId({ profile, year, artworks, currentArtwork }) {
  const yearText = String(year ?? '').trim();

  if (!yearText) {
    return '';
  }

  const initials = getArtistInitials(profile);
  const prefix = `${initials}-${yearText}-`;
  const currentInventoryNumber = currentArtwork?.inventoryNumber?.trim().toUpperCase();

  if (
    currentArtwork &&
    String(currentArtwork.year) === yearText &&
    currentInventoryNumber?.startsWith(prefix) &&
    !isDuplicateInventoryId({
      inventoryNumber: currentInventoryNumber,
      artworks,
      excludeArtworkId: currentArtwork.id,
    })
  ) {
    return currentInventoryNumber;
  }

  const matcher = new RegExp(`^${escapeRegExp(prefix)}(\\d{3})$`);
  const sequences = artworks
    .filter((artwork) => artwork.id !== currentArtwork?.id)
    .map((artwork) => artwork.inventoryNumber.trim().toUpperCase().match(matcher)?.[1])
    .filter(Boolean)
    .map((value) => Number(value));

  const nextSequence = (Math.max(0, ...sequences) + 1).toString().padStart(3, '0');

  return `${prefix}${nextSequence}`;
}
