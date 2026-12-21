# Decision log — Weather Dashboard (Task 1)

## 2026-12-10 — Project setup

- **Did:** Verified that the `rs-react-setup` starter is a Vite React + TypeScript project with Oxlint, Oxfmt, and Husky. The TypeScript source contains no `any` types or `@ts-ignore` directives. Lint, formatting, the starter test, and the production build passed. The pre-commit hook successfully ran its checks, including lint and formatting.
- **Options considered:** Reviewed the provided starter configuration against the Feature 1 requirements.
- **Decision & justification:** Used the starter configuration because it already contains the required setup.
- **Concepts explained:** The pre-commit hook runs checks before a commit.
- **TODO:** None.
- **Skills used:** /log-decision

## 2026-12-10 — Search form state placement

- **Did:** Planned where the city and units state will live for Feature 2.
- **Options considered:** Keep the state in the form and pass the values to the parent on submit, or keep it in the parent and pass values and change handlers to the form. Compared which components need the values during editing and after submission. Reading: `docs/hooks.md`, Basic Hooks (`useState`).
- **Decision & justification:** Keep the city and units in the parent so the results component can receive the information it needs through props without a state manager or React Context.
- **Concepts explained:** A controlled form can receive its values and change handlers through props.
- **TODO:** Sketch what the form and results area receive from the parent, then implement the Feature 2 layout and form controls.
- **Skills used:** /options, /composition-review

## 2026-12-11 — Search form submission

- **Did:** Planned how the submit handler will receive the selected units.
- **Options considered:** Reviewed where the submit handler could live with `SearchForm` and `MeasureInput` as siblings, focusing on how the handler would access the city and units. Reading: `docs/TASK.md`, Features 2–3.
- **Decision & justification:** Keep the submit handler in `SearchForm` and pass `isImperial` from `App` so the handler can read the selected units alongside the city.
- **Concepts explained:** Sibling components can receive values from shared state through their parent.
- **TODO:** Wire the units prop into `SearchForm` and check that submission reads both values.
- **Skills used:** /composition-review, /review

## 2026-12-11 — Units state type

- **Did:** Chose how to represent the selected units in the form state.
- **Options considered:** A boolean `isImperial` flag or a `units` value limited to `'metric' | 'imperial'`. Compared how each representation passes from the form to a saved location. Reading: `docs/hooks.md`, Basic Hooks (`useState`), and `docs/TASK.md`, Feature 4.
- **Decision & justification:** Use `'metric' | 'imperial'` because the selected string can be used directly as the option value and as the basis for its label.
- **Concepts explained:** Each radio has its own value and label, while both radios share the same group name.
- **TODO:** Update the units state and props, then verify that the submit handler receives the selected string.
- **Skills used:** /options

## 2026-12-11 — Units labels and type source

- **Did:** Chose how to connect the allowed units type to the labels shown in the form.
- **Options considered:** Declare the units type explicitly and check the label map against it, or derive the type from the label map. Compared what happens when a key is removed. Reading: `docs/TASK.md`, Feature 4.
- **Decision & justification:** Derive the units type from the label map so the allowed values change along with its keys.
- **Concepts explained:** `keyof typeof` derives a type from the keys of an object. The form state still holds one selected key.
- **TODO:** Add the label map and check that its keys match the required `metric` and `imperial` values.
- **Skills used:** /debug-coach

## 2026-12-11 — Units module location

- **Did:** Compared locations for the units type and label map.
- **Options considered:** A shared `src/units.ts` module or a `units/` folder grouped with search or weather code. Considered which parts of the app will import the type and the labels. Reading: `docs/TASK.md`, Feature 4.
- **Decision & justification:** Declined by student at this point. Asked for a recommendation. No location or justification has been given yet.
- **Concepts explained:** Module placement can reflect which parts of the app use it.
- **TODO:** Choose a location and record the reason.

## 2026-12-11 — Search feature folder

- **Did:** Chose a folder structure for the search feature and its units module.
- **Options considered:** Keep the existing `src/components/` layout and place units in a shared module, or group search files under `src/features/search/`. Reading: `docs/TASK.md`, Features 2 and 4.
- **Decision & justification:** Use `src/features/search/` to keep the search component, its styles, types, and units module together.
- **Concepts explained:** A feature folder groups files by the part of the app they support.
- **TODO:** Organize the search files and revisit the location of `Units` when another feature needs to import it.

## 2026-12-12 — Units selector placement

- **Did:** Revisited where to render `MeasureInput` while keeping the selected units state in `App`.
- **Options considered:** Nest the selector in `SearchForm` and pass the value and change handler through the form, or render the selector beside the form and pass the selected value to `SearchForm`. Reading: `docs/TASK.md`, Features 2–3, and `docs/hooks.md`, Basic Hooks (`useState`).
- **Decision & justification:** Declined by student at this point. Asked which of the two layouts fits better. No revised choice was given yet.
- **Concepts explained:** A child receives the selected value and a change handler through props. The placement of a native form control affects whether it is included in the form data by default.
- **TODO:** Confirm the selector placement and give the reason.

## 2026-12-12 — Units selector in the search form

- **Did:** Chose where to render the units inputs.
- **Options considered:** A separate `MeasureInput` beside or inside `SearchForm`, or units inputs written directly in the form. Reading: `docs/TASK.md`, Features 2–3.
- **Decision & justification:** Put the units inputs directly in `SearchForm` without a separate `MeasureInput` component because the city and units are submitted together in the same search request.
- **Concepts explained:** The location of an input in the form is separate from where its React state is stored.
- **TODO:** Render the units inputs in the form and check that submission reads the city and the selected units.

## 2026-12-12 — Search form and units verified

- **Did:** Implemented the controlled city input and labeled radio buttons in `SearchForm`. The student confirmed in the browser that submitting the same city with each option logs the corresponding units. TypeScript, lint, formatting, and the starter test passed.
- **Options considered:** A label map, a standalone string union, or a list of values with a derived type. Compared how each represents the units used in the form and saved locations (Features 2 and 4).
- **Decision & justification:** Use a list of values because the state only needs `metric` and `imperial`. Derive the labels from those values.
- **Concepts explained:** `as const` preserves the literal values, and indexed access derives the union of array elements. Each radio updates the selected value in the parent.
- **TODO:** Choose a weather data source for Feature 3 and connect form submission to the weather request.

## 2026-12-12 — Weather data source

- **Did:** Selected the weather data source for Feature 3.
- **Options considered:** Open-Meteo, another public API without a key, or local mock data. Reading: `docs/TASK.md`, Feature 3 and API FAQ.
- **Decision & justification:** I chose Open-Meteo because it is easy to use, requires no API key for this project, and lets me use real weather data without preparing local mock data.
- **Concepts explained:** Geocoding finds matching locations by name. The weather API uses coordinates to retrieve current conditions.
- **TODO:** Inspect geocoding responses for a matching city and a search with no matches.

## 2026-12-13 — Geocoding response types

- **Did:** Inspected matching and no-match responses and defined `GeocodingLocation` and `GeocodingResponse`. TypeScript passed.
- **Options considered:** Checked whether a search with no matches returned an empty array or omitted `results`.
- **Decision & justification:** Made `results` optional because the no-match response contained only `generationtime_ms`.
- **Concepts explained:** An optional array property can be absent even when the response object exists.
- **TODO:** Implement the city lookup and handle a response with no matches.

## 2026-12-13 — City lookup

- **Did:** Implemented `getGeocodingLocation` with an encoded city name, an HTTP status check, and a separate error for no matches. TypeScript and lint passed.
- **Options considered:** Compare the optional array length with zero or check its truthiness directly.
- **Decision & justification:** Check the length directly because both zero and an absent length are falsy.
- **Concepts explained:** Optional chaining returns `undefined` when `results` is missing. An HTTP success can still have no matching cities.
- **TODO:** Decide how to handle multiple matches before requesting current weather.

## 2026-12-14 — Temperature units for requests and storage

- **Did:** Decided how to handle temperature units when fetching and saving weather.
- **Options considered:** Always request Celsius or request the selected units and convert Fahrenheit to Celsius before saving. Compared both approaches with Features 3 and 4 in `docs/TASK.md`.
- **Decision & justification:** Request the selected units and convert Fahrenheit to Celsius before saving because `tempC` must store the temperature in Celsius.
- **Concepts explained:** `current_units` identifies the units of the values in `current`.
- **TODO:** Complete `MeteoResponse` for the current weather fields and their units.

## 2026-12-14 — Multiple city matches

- **Did:** Decided which location to use when a city search returns several matches.
- **Options considered:** Use the first match automatically or let the user choose a location.
- **Decision & justification:** Use the first match automatically because I expect it to be the city the user most likely meant.
- **Concepts explained:** Several cities can share the same name, so an exact name match alone cannot confirm which one the user meant.
- **TODO:** Pass the first match's coordinates and the selected units to the weather request.

## 2026-12-14 — City search and weather lookup

- **Did:** Connected geocoding to the weather request in `getWeather`. The result includes the selected units, a numeric Celsius temperature, weather code, and fetch timestamp. TypeScript, lint, and formatting checks passed.
- **Options considered:** Include the temperature symbol in the stored value or add it when rendering the result.
- **Decision & justification:** Add the unit symbol when rendering so `tempC` stays numeric as required by `SavedLocation`.
- **Concepts explained:** The fetch timestamp records when the app received the weather data. The API timestamp describes when the weather conditions apply.
- **TODO:** Connect form submission to the search effect and handle loading, errors, and stale responses.

## 2026-12-14 — Submitted search state

- **Did:** Planned how form submission will trigger the weather lookup.
- **Options considered:** Have the effect depend on the live form fields or on a separate snapshot of the submitted values. Reading: `docs/hooks.md`, Basic Hooks (`useEffect`).
- **Decision & justification:** Store the city and units together in separate state updated by `handleSearchForm` so editing the fields only triggers a search once the form is submitted.
- **Concepts explained:** The current form values can change while the last submitted search stays the same.
- **TODO:** Represent the initial state before the first search and pass submitted values from the form to the parent.

## 2026-12-14 — Search effect ownership

- **Did:** Moved the search request effect out of `SearchForm` into `App`, keyed on the submitted search snapshot (`searchFormData`), and began holding the search result in `App` state.
- **Options considered:** Effect in `SearchForm` (a first reading of Feature 6 as requiring the effect there) vs effect in `App` driven by the submitted snapshot; result/`loading`/`error` held in `App` with `useState`. Reading: `docs/TASK.md` Features 3 and 6, `docs/hooks.md` Basic Hooks (`useEffect`).
- **Decision & justification:** Keep the effect in `App` because the data it produces is needed by a component at the `App` level; hold the result, `loading`, and `error` in `App` with `useState`.
- **Concepts explained:** Feature 6 constrains that requests run through `useEffect`, not which component contains the effect. An async function declared inside an effect must be invoked, otherwise the request never runs. `getWeather` reports failures by throwing, so an effect that discards the promise leaves an unhandled rejection.
- **TODO:** Choose the mechanism for discarding stale responses (ignore flag in cleanup vs `AbortController`) and justify it; then invoke the request, catch errors, and drive `loading`/`error`.
- **Skills used:** /explain

## 2026-12-14 — Cancel obsolete weather searches

- **Options considered:** Ignore stale responses with a local flag or cancel the requests with `AbortController`.
- **Decision & justification:** Use `AbortController` to cancel the previous request and handle cancellation separately from request failures.
- **Did:** Passed the signal to both fetches and guarded result, error, and loading updates after cancellation. TypeScript and formatting checks passed. Lint reported two function-length warnings and no errors.
- **TODO:** Verify cancellation in the browser with two searches submitted in quick succession.

## 2026-12-14 — Weather search hook

- **Did:** Extracted the weather request state and effect into `useGetWeather`. TypeScript and formatting passed. Lint reported one function length warning in the hook.
- **Options considered:** Extract the weather request into a custom hook or extract the results UI into a component. Reading: `docs/hooks.md`, Custom Hooks.
- **Decision & justification:** Extract the weather request hook first because `App` has accumulated several hooks.
- **Concepts explained:** The hook receives the submitted search and exposes the result, loading state, and error state.
- **Verification:** The student reported that the refactored search works.
- **Follow-up:** Added an early exit for an empty city before starting the request. TypeScript, lint, and formatting passed without the previous function length warning.

## 2026-12-14 — Temperature display review

- **Did:** Checked the weather guard and one-decimal display in both units. TypeScript, lint and the heading smoke test passed.
- **Options considered:** Round the displayed temperature to one or two decimal places. Reading: `docs/TASK.md`, Features 3 and 4.
- **Decision & justification:** Display one decimal place and append the unit at render time to keep `tempC` numeric.
- **Concepts explained:** Checking the weather object preserves zero as a valid temperature.
- **TODO:** Format WeatherResult and address search failure messages and console output.
- **Skills used:** /review

## 2026-12-14 — Saved locations state

- **Did:** Selected the state management approach for Feature 4.
- **Options considered:** Compared `useState` and `useReducer` for adding, removing and refreshing individual locations and testing updates in isolation. Reading: `docs/hooks.md`, Basic Hooks and Advanced Hooks.
- **Decision & justification:** Use `useState` for simplicity.
- **Concepts explained:** Each saved location has its own request status.
- **TODO:** Implement and test pure collection updates for adding, removing and refreshing locations.
- **Skills used:** /explain

## 2026-12-15 — SavedLocations props

- **Did:** Defined the planned props for the saved locations list.
- **Options considered:** Pass the state setter or an `onRemove` callback. Compared where removal logic lives and which updates the list can request. Reading: `docs/TASK.md`, Feature 4.
- **Decision & justification:** Pass `savedLocations` and `setSavedLocations` because the list should be able to update the entire collection.
- **Concepts explained:** The parent owns the state even when a child calls its setter.
- **TODO:** Render the list independently of search results and implement removal by ID.

## 2026-12-15 — Saved location refresh

- **Did:** Added duplicate checks by ID, removal, and an effect per saved item that refreshes weather using saved coordinates and units. The build and heading smoke test passed.
- **Options considered:** Pass the setter or an update callback to the item. Run effects in the list or individual items. Reading: `docs/TASK.md` Features 4 and 6 and `docs/hooks.md` Basic Hooks.
- **Decision & justification:** The student chose an update callback and implemented the effect in each item. Rationale still pending.
- **Concepts explained:** Immutable replacement by ID preserves order. Async updates can use an outdated list.
- **TODO:** Check concurrent refreshes, effect dependencies and visible item error states.

## 2026-12-15 — Test planning

- **Did:** Reviewed the heading smoke test and identified search and saved-list scenarios. Installed MSW for Node and verified the existing smoke test.
- **Options considered:** Vitest fetch mocks or MSW. Reading: Testing strategy in `docs/README.md`.
- **Decision & justification:** Use MSW for more advanced control over network requests. Start with successful search, removal and duplicate prevention (1, 5, 6).
- **Concepts explained:** Assert visible results and loading transitions instead of internal setter calls.
- **TODO:** Cover removal and duplicate prevention, then measure coverage again.
- **Skills used:** /test-ideas, /debug-coach
- **Follow-up:** MSW returned the expected weather. The search assertion failed because its text matcher was case-sensitive.
- **Verification:** After the case-insensitive matcher change, both tests passed locally. Coverage reached 59.23% statements, 34.61% branches, 51.42% functions and 59.67% lines.
- **2026-12-16 verification:** Removal, duplicate prevention and refresh tests now pass locally. The refresh test overrides the MSW forecast response after saving. All five tests passed with 83.84% statement, 51.92% branch, 94.28% function and 83.06% line coverage.

## 2026-12-16 — Saved location persistence

- **Did:** Defined the responsibilities of App and the planned useLocalStorage hook.
- **Options considered:** Manage state inside the hook or keep state in App and delegate storage synchronization to the hook. Considered reuse and testing. Reading: docs/hooks.md, Custom Hooks.
- **Decision & justification:** Keep state in App and use the hook for reading and writing localStorage because I find this approach simpler and reusable.
- **Concepts explained:** A custom hook can use other React hooks internally.
- **TODO:** Plan how to restore saved data before the first write and handle missing or invalid values.

## 2026-12-16 — Malformed JSON on startup

- **Did:** Defined the expected behavior when parsing stored data fails.
- **Options considered:** Call the setter in the catch block or keep the initial state.
- **Decision & justification:** Skip the setter because App already initializes saved locations to an empty array.
- **Concepts explained:** JSON.parse throws a SyntaxError for malformed JSON. Valid JSON still needs a shape check.
- **TODO:** Implement and test the read path before enabling writes.

## 2026-12-16 — When to read saved locations

- **Did:** Selected when to read saved locations.
- **Options considered:** Read in the state initializer or read in an effect and wait for it before writing. Reading: docs/hooks.md, Basic Hooks.
- **Decision & justification:** Read during state initialization so saved locations are available immediately.
- **Concepts explained:** An initializer returns the starting value. Reading in an effect restores the value after the initial render.
- **TODO:** Verify that the initializer restores valid data and falls back to an empty list for invalid data.
- **Skills used:** /options

## 2026-12-17 — Saved locations reader

- **Did:** Chose the API for reading saved locations during state initialization.
- **Options considered:** A dedicated readSavedLocations function or a generic reader that accepts a key and a validator. Reading: docs/hooks.md, Custom Hooks.
- **Decision & justification:** Use readSavedLocations because the app has no current need for a generic reader.
- **Concepts explained:** A dedicated reader can validate the stored list and supply the empty-list fallback.
- **TODO:** Finish the validator and connect the reader to the state initializer in App.
- **Skills used:** /log-decision

## 2026-12-17 — Saved location persistence verification

- **Did:** Connected the saved locations initializer to browser storage. Added a reusable hook that writes the list when its state changes.
- **Options considered:** See the earlier decisions on state ownership and initialization.
- **Decision & justification:** See the earlier persistence decisions.
- **Concepts explained:** Tests that share a storage key must start with an independent storage state.
- **Verification:** The student reported that persistence worked in the browser. The production build passed. The refresh test passed in isolation and failed in the full suite because it restored a city from a previous test.
- **Follow-up:** Clearing the saved locations key after each test restored isolation. The production build and all five tests passed. Coverage was 79.35% statements, 30.10% branches, 90% functions and 78.52% lines.
- **TODO:** Add persistence tests and recheck the coverage thresholds.
- **2026-12-20 verification:** Added tests for restoring saved locations and recovering from malformed JSON. All seven tests passed. Coverage reached 85.16% statements, 65.59% branches, 95% functions and 84.56% lines.

## 2026-12-20 — Feature 6 refresh review

- **Did:** Reviewed per-city refresh callbacks and effect dependencies.
- **Options considered:** Compare state snapshots with functional updates and examine callback identity. Reading: docs/hooks.md, Basic Hooks and Advanced Hooks.
- **Decision & justification:** Use a functional update in updateLocation so Berlin stays in the list when added while Minsk is refreshing.
- **Concepts explained:** A pending request can retain a previous list and overwrite later changes.
- **TODO:** Verify concurrent refreshes and deletion during refresh.
- **Skills used:** /hooks-review

## 2026-12-21 — Refresh callback identity

- **Did:** Selected an approach for passing updateLocation to saved city items.
- **Options considered:** Keep the callback in the effect dependencies with useCallback or omit it and risk retaining an older closure. Reading: docs/hooks.md, Advanced Hooks.
- **Decision & justification:** The student chose `useCallback` to prevent `useEffect` from restarting solely because `updateLocation` gets a new reference on re-render.
- **Concepts explained:** Callback parameters and values captured from the parent scope have different roles in dependency tracking.
- **TODO:** Verify request counts while typing during a refresh.
- **Verification:** Added MSW tests for server errors and removal during refresh. The removal test uses a fixed delay. The concurrent refresh test is still an empty placeholder.
