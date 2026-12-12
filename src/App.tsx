import { useState } from 'react';
import { SearchForm } from './features/search/Search';
import { measureName, type Units } from './features/search/units';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
  const [search, setSearch] = useState('');
  const [measureUnit, setMeasureUnit] = useState<Units>(measureName[0]);

  // results of search sortd with the resulting saved location

  return (
    <main>
      <h1>Weather Dashboard</h1>
      <div>
        search area
        <SearchForm
          search={search}
          setSearch={setSearch}
          measureUnit={measureUnit}
          setMeasureUnit={setMeasureUnit}
        />
      </div>
      <div>results area</div>
    </main>
  );
}
