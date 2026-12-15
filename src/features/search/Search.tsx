import { type SubmitEvent } from 'react';
import type { SearchFormData } from '../../App';
import { type Units } from './units';
import { MeasurePicker } from './MeasurePicker';

export function SearchForm({
  search,
  setSearch,
  measureUnit,
  setMeasureUnit,
  setSearchFormData,
}: {
  search: string;
  setSearch: (search: string) => void;
  measureUnit: Units;
  setMeasureUnit: (value: Units) => void;
  setSearchFormData: (data: SearchFormData) => void;
}) {
  const handleSearchForm = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSearchFormData({ cityName: search, measureUnit });
  };

  return (
    <form onSubmit={handleSearchForm}>
      <input
        aria-label="Search input"
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button>search</button>
      <MeasurePicker measureUnit={measureUnit} setMeasureUnit={setMeasureUnit} />
    </form>
  );
}
