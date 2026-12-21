import { useCallback } from 'react';
import type { SavedLocation } from '../search/get-weather';
import { SavedLocationItem } from './SavedLocationItem';

export function SavedLocation({
  savedLocations,
  setSavedLocations,
}: {
  savedLocations: SavedLocation[];
  setSavedLocations: React.Dispatch<React.SetStateAction<SavedLocation[]>>;
}) {
  const handleRemove = (id: string) => {
    const filtered = savedLocations.filter((location) => location.id !== id);
    setSavedLocations(filtered);
  };

  const refreshItem = (id: string) => {
    const updated: SavedLocation[] = savedLocations.map((location) => {
      if (location.id === id) {
        return {
          ...location,
          status: 'loading',
        };
      }

      return location;
    });

    setSavedLocations(updated);
  };

  const updateLocation = useCallback(
    (location: SavedLocation) => {
      setSavedLocations((prev) =>
        prev.map((item) => {
          if (item.id === location.id) {
            return location;
          }

          return item;
        }),
      );
    },
    [setSavedLocations],
  );

  return (
    <div>
      saved:
      {savedLocations.map((location) => (
        <SavedLocationItem
          key={location.id}
          updateLocation={updateLocation}
          handleRemove={handleRemove}
          location={location}
          refreshItem={refreshItem}
        />
      ))}
    </div>
  );
}
