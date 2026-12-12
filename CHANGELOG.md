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
