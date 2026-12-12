import type { SubmitEvent } from 'react';
import { capitalizeText } from '../../utils/text';
import { measureName, type Units } from './units';

export function SearchForm({
  search,
  setSearch,
  measureUnit,
  setMeasureUnit,
}: {
  search: string;
  setSearch: (search: string) => void;
  measureUnit: Units;
  setMeasureUnit: (value: Units) => void;
}) {
  const handleSearchForm = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(search, measureUnit);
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
      <div>
        <label>
          <input
            name="measure-input"
            type="radio"
            checked={measureUnit === measureName[0]}
            onChange={() => setMeasureUnit(measureName[0])}
          />
          {capitalizeText(measureName[0])}
        </label>
        <label>
          <input
            name="measure-input"
            type="radio"
            checked={measureUnit === measureName[1]}
            onChange={() => setMeasureUnit(measureName[1])}
          />
          {capitalizeText(measureName[1])}
        </label>
      </div>
    </form>
  );
}
