import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { mockProfile } from '../data/mockProfile.js';
import {
  createArtwork as createArtworkRequest,
  deleteArtwork as deleteArtworkRequest,
  generateInventoryId as generateInventoryIdRequest,
  listArtworks,
  updateArtwork as updateArtworkRequest,
} from '../services/api/artworks.js';

const ArtworksContext = createContext(null);

function normalizeArtwork(artwork) {
  return {
    ...artwork,
    year: Number(artwork.year),
    currentLocation: artwork.currentLocation ?? artwork.location ?? '',
    location: artwork.currentLocation ?? artwork.location ?? '',
    description: artwork.description ?? '',
    notes: artwork.notes ?? '',
    image: artwork.image ?? '',
    series: artwork.series ?? '',
    medium: artwork.medium ?? '',
    dimensions: artwork.dimensions ?? '',
    price: artwork.price ?? '',
    status: artwork.status ?? 'Available',
    inventoryNumber: artwork.inventoryNumber ?? '',
    tags: artwork.tags ?? [],
  };
}

export function ArtworksProvider({ children }) {
  const [artworks, setArtworks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function load() {
      setIsLoading(true);
      setError('');

      try {
        const data = await listArtworks();
        if (isMounted) {
          setArtworks(data.map(normalizeArtwork));
        }
      } catch (loadError) {
        if (isMounted) {
          setError(loadError instanceof Error ? loadError.message : 'Unable to load artworks.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      isMounted = false;
    };
  }, []);

  const value = useMemo(
    () => ({
      artworks,
      profile: mockProfile,
      isLoading,
      error,
      clearError: () => setError(''),
      addArtwork: async (artworkInput) => {
        const newArtwork = normalizeArtwork(await createArtworkRequest(artworkInput));
        setArtworks((current) => [newArtwork, ...current]);
        return newArtwork;
      },
      updateArtwork: async (artworkId, artworkInput) => {
        const updatedArtwork = normalizeArtwork(
          await updateArtworkRequest(artworkId, artworkInput),
        );
        setArtworks((current) =>
          current.map((artwork) => (artwork.id === artworkId ? updatedArtwork : artwork)),
        );
        return updatedArtwork;
      },
      deleteArtwork: async (artworkId) => {
        await deleteArtworkRequest(artworkId);
        setArtworks((current) => current.filter((artwork) => artwork.id !== artworkId));
      },
      generateInventoryNumber: async ({ year, excludeArtworkId }) => {
        const response = await generateInventoryIdRequest({ year, excludeArtworkId });
        return response.inventoryNumber;
      },
      getArtworkById: (artworkId) => artworks.find((artwork) => artwork.id === artworkId),
    }),
    [artworks, error, isLoading],
  );

  return <ArtworksContext.Provider value={value}>{children}</ArtworksContext.Provider>;
}

export function useArtworks() {
  const context = useContext(ArtworksContext);

  if (!context) {
    throw new Error('useArtworks must be used inside an ArtworksProvider.');
  }

  return context;
}
