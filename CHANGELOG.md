# Decision log — Mini-shop (Task 3)

## 2026-12-22 — State library choice

- **Did:** Created the Task 3 working branch from state-management, prepared the starter dependencies and installed Zustand 5.1.0.
- **Verification:** Build, lint, formatting, starter unit test and starter E2E test passed. Installed the required Playwright Chromium browser.
- **Options considered:** Redux Toolkit and Zustand. Criteria included store structure and setup, selective subscriptions, immutable updates, persistence, testing and the Task 4 query-library pairing. Reading: `docs/state-management.md`, Theory and Questions to weigh.
- **Decision & justification:** Zustand — «проще настройка, меньше кода».
- **Concepts explained:** Selective subscriptions, and the later pairing of Redux Toolkit with RTK Query or Zustand with TanStack Query.
- **TODO:** Sketch the product and cart state, actions and selectors. Context vs store, persistence, router, unit testing and E2E scope remain unresolved (not student's call) because those decision points have yet to be reached.

## 2026-12-22 — Cart item structure

- **Did:** Continued planning the cart state.
- **Options considered:** Product ID and quantity, or product data and quantity. Criteria included data duplication, price changes and restoration after reload. Reading: `docs/state-management.md`, Zustand Path.
- **Decision & justification:** Declined by student — «не знаю, давай делать сразу». The cart item structure is still undecided; justification remains open.
- **TODO:** Revisit the choice with a concrete example before implementing the cart store.

> **2026-12-22 — Note:** The student asked to start implementation before choosing the cart item structure; continued coaching through a practical example.

## 2026-12-24 — Cart item structure follow-up

- **Did:** Compared the two models using a catalog price change.
- **Options considered:** Product ID and quantity, or a copy of the product data and quantity. Reading: `docs/state-management.md`, Zustand Path.
- **Decision & justification:** The student chose product data and quantity and would «обновить объект корзины» when the catalog price changes. The reason for keeping a copy is pending.
- **Concepts explained:** A copied price stays the same until the cart entry is updated.
- **TODO:** Clarify why to keep a copy and when to refresh it before implementing the cart store.

## 2026-12-24 — Cart item rationale

- **Did:** Recorded the reason for keeping product data and quantity in the cart entry.
- **Options considered:** Referencing a product by ID or keeping its data in the cart. See `docs/state-management.md`, Zustand Path.
- **Decision & justification:** Keep product data and quantity for «быстрый доступ к цене». The student also mentioned a user ID, which is not required by the task.
- **Concepts explained:** Keeping the price on the cart entry lets the cart read it directly. The product ID identifies which catalog item to match when refreshing the copy.
- **TODO:** Draft the cart item type and decide when to refresh copied product data.

## 2026-12-25 — Catalog and cart composition review

- **Did:** Reviewed the one-product prototype and its Zustand subscription.
- **Options considered:** A single store with catalog and cart sections, or separate catalog and cart stores. Criteria: ownership of catalog data, coordinating price updates, selective subscriptions and cart-only persistence. See `docs/state-management.md`, Zustand Path and Questions to weigh.
- **Decision & justification:** Unresolved (not student's call) — the store layout options were just presented.
- **Concepts explained:** A global count cannot identify individual cart entries. Zustand selectors let components subscribe to specific parts of state.
- **Skills used:** /composition-review
- **TODO:** Choose the store layout and try adding two different products independently.

## 2026-12-25 — Store layout follow-up

- **Did:** Compared state ownership using a catalog price refresh and cart-only persistence.
- **Options considered:** A shared store with separate catalog and cart sections or separate stores. See `docs/state-management.md`, Zustand Path.
- **Decision & justification:** Declined by student — asked the coach which layout is better for the application. Choice and justification remain open.
- **TODO:** Choose a layout based on how catalog and cart updates should be coordinated.

## 2026-12-25 — Separate catalog and cart stores

- **Did:** Recorded the store layout for the catalog and cart.
- **Options considered:** A shared Zustand store with separate sections or two Zustand stores. Compared data ownership, price refresh and cart-only persistence. See `docs/state-management.md`, Zustand Path.
- **Decision & justification:** Two separate stores — «они связаны но независимы».
- **Concepts explained:** The add-to-cart action is the point where a selected catalog product is passed to the cart.
- **TODO:** Try adding two demo products independently. Decide how to coordinate catalog price refreshes when adding that behavior.

## 2026-12-26 — Cart store review

- **Did:** Reviewed `addProduct` in isolation. TypeScript rejected the updater because it returns `void`. A runtime check confirmed that the first add mutated the previous state and replaced the store state with `undefined`.
- **Concepts explained:** Zustand updaters return a state update. Cart item lookup must compare the stored product ID with the incoming product ID. See `docs/state-management.md`, Zustand Path → Updating State.
- **Skills used:** /state-review
- **TODO:** Review immutable updates and verify that adding two different products and adding the same product twice affect the expected entries.

## 2026-12-26 — Cart updater follow-up

- **Did:** Rechecked `addProduct` after the product ID comparison was corrected. TypeScript still rejects both return branches. The first add replaces the store with a number, and the repeat add mutates the previous entry.
- **Concepts explained:** `push` returns a length. A Zustand updater needs a partial state object with the `products` key, and every entry in that array needs the same shape.
- **Skills used:** /state-review
- **TODO:** Fix and verify the first-add branch, then verify the repeat-add branch preserves the previous state.

## 2026-12-26 — Cart updater reference check

- **Did:** Verified that adding a mug twice and a plate once produces counts of 2 and 1. The earlier snapshot still changes from 1 to 2 on repeat add because both arrays share the entry object.
- **Concepts explained:** `slice()` makes a shallow array copy. Updating an entry immutably also requires a new entry object.
- **Skills used:** /state-review
- **TODO:** Verify that repeat add preserves the previous entry count.

## 2026-12-26 — Immutable cart update verified

- **Did:** Verified that adding a mug twice and a plate once produces counts of 2 and 1. The previous mug entry still has count 1, and the updated entry is a new object.
- **Skills used:** /state-review
- **TODO:** Connect the cart view to the store when resuming work on the UI.

## 2026-12-26 — Cart ID model debugging

- **Did:** Reviewed the student's change to ID and quantity entries. The build reports a mismatch between the `productsCount` field and the old `products` key in the updater.
- **Decision & justification:** The student switched the implementation to `{ id, count }`. The rationale is still pending.
- **Concepts explained:** The declared state key, reads in an updater and its returned partial state must agree.
- **Skills used:** /debug-coach
- **Verification:** After the student aligned the state keys, the build passed. An isolated store check confirmed counts of 2 and 1 for two different IDs and preserved the previous count of 1.
- **TODO:** Correct the property used for the displayed price.

## 2026-12-27 — Zustand self-check

- **Did:** Completed four questions on Zustand and clarified the rationale for the cart model introduced on 2026-12-26.
- **Options considered:** Keeping product data in each entry or resolving IDs against the catalog. Compared data ownership, access to the catalog and lookup cost.
- **Decision & justification:** Store `{ id, count }` in the cart — «чтобы оставался один источник истины для product». The student identified the cost of looking up each product by ID as the catalog grows.
- **Concepts explained:** Shallow merging, immutable array updates, selector subscriptions and the cost of repeated array searches.
- **Skills used:** /quiz-me
- **TODO:** Revisit selective subscriptions and how a stable action reference affects rendering.

## 2026-12-27 — Catalog access in Cart

- **Options considered:** Select products in App and pass them as a prop, or select them directly in Cart. Compared subscription scope and test setup using Selective subscriptions in `docs/state-management.md`.
- **Skills used:** /options
- **Decision & justification:** The student leans toward passing products through App based on render behavior — «наверное в большей степени зависит от рендеров, значит передавать через app логичнее».
- **Concepts explained:** App subscribes to the whole cart store. Adding an item triggers an App render even when the catalog reference stays the same.
- **TODO:** Trace which components need to subscribe to quantity changes.

## 2026-12-28 — Cart quantity subscription

- **Did:** Traced how App passes quantities to Cart.
- **Options considered:** Read quantities in App or subscribe in Cart. See Selective subscriptions in `docs/state-management.md`.
- **Decision & justification:** Asked whether App needs a quantity subscription when only Cart displays quantities, the student answered «не нужно».
- **Concepts explained:** Destructuring the hook result still subscribes to the whole store.
- **TODO:** Check which components render on a quantity change.

## 2026-12-28 — Cart totals

- **Did:** Discussed the inputs for the cart summary.
- **Options considered:** Store totals as fields or derive them from quantities and catalog prices. See Choosing the State Structure in `docs/state-management.md`.
- **Decision & justification:** The student proposed storing both totals in cart state because «они относятся к корзине».
- **Concepts explained:** Total quantity depends on cart entries. Total price also depends on the catalog.
- **TODO:** Trace how a catalog price change would affect the stored total.

## 2026-12-28 — Derive totals in Cart

- **Did:** Revisited the earlier proposal to store totals after tracing a price change.
- **Options considered:** Store totals in cart state or calculate them during render. See Choosing the State Structure in `docs/state-management.md`.
- **Decision & justification:** Calculate totalPrice and totalCount during Cart renders for now — «потому что больше они нигде не нужны, пока что».
- **Concepts explained:** Derived values can be recalculated from the current quantities and prices when Cart renders.
- **TODO:** Display and check both totals for an empty cart and repeated items.

## 2026-12-28 — Reuse cart item lookups

- **Did:** Verified totals for an empty cart, repeated additions and a decrement. Identified two catalog searches per cart entry.
- **Options considered:** Look up products separately during rendering and summation, or share a derived array.
- **Decision & justification:** To avoid repeating the lookup, the student proposed «создать новый массив где связаны по id counts и product».
- **Concepts explained:** A derived array can supply both the price calculation and rendered rows.
- **TODO:** Handle a missing catalog ID and check the totals again.

## 2026-12-28 — Cart persistence

- **Did:** Discussed where persistence runs and how to verify restoration.
- **Options considered:** Zustand persist, a store subscription or a custom hook. Compared storage ownership, restoration and testing. Reading: Zustand Path and Testing in docs/state-management.md.
- **Decision & justification:** The student chose persist — «насколько я знаю там есть заготовки для тестов».
- **Concepts explained:** Persistence runs at store level. The Zustand testing guide provides a store reset example for Vitest. Restoring saved items requires a separate check.
- **TODO:** Check cart quantities after a reload and after removing the last item.

## 2026-12-28 — Theme context scope

- **Did:** Discussed access to the theme throughout the component tree.
- **Options considered:** Context consumers and Zustand selectors. Reading: Understanding Context API in docs/context-api.md.
- **Decision & justification:** The student described wrapping the app so every descendant can access the theme.
- **Concepts explained:** Descendants can access the provider value. Components reading that context subscribe to its changes.
- **TODO:** Compare update behavior and frequency for the theme and cart.

## 2026-12-28 — Context vs store rationale (Feature 6)

- **Did:** Recorded the student's rationale for theme and cart state.
- **Options considered:** React Context and Zustand selectors. Compared access across the component tree and subscriptions to individual fields.
- **Decision & justification:** Context makes the theme available throughout the app and updates components that read it when it changes. For the cart, Zustand lets each component subscribe to just the values it needs — «выбирать только те переменные которые нужны для текущей компоненты».
- **Concepts explained:** A context value change triggers updates for its consumers. The catalog can select the stable addProduct action independently of cart quantities.
- **TODO:** Implement the light/dark theme switch and verify it affects both the catalog and cart.

## 2026-12-28 — Theme state ownership

- **Did:** Identified where the theme state and setter will live.
- **Options considered:** Local switcher state or a shared provider above App.
- **Decision & justification:** The student chose ThemeProvider so descendants can access the shared theme and setter.
- **Concepts explained:** The context fallback is created at module scope. The live setter becomes available when the provider renders.
- **TODO:** Align the context type and fallback with the provider value.

## 2026-12-28 — Missing theme provider

- **Did:** Defined the expected behavior outside ThemeProvider.
- **Options considered:** A fallback object with a placeholder setter or a custom hook checking the nullable context.
- **Decision & justification:** The student wants a missing provider to surface immediately — «получить ошибку».
- **Concepts explained:** Throwing on null lets TypeScript narrow the hook's return type.
- **TODO:** Implement useTheme and consume it in ThemeSwitcher.

## 2026-12-29 — Theme switcher checkpoint

- **Did:** Verified that the provider and switcher compile. The starter test renders App without ThemeProvider and triggers the missing-context error.
- **Decision & justification:** The student chose ThemeProvider for the effect with [theme] as its dependency. The provider owns the theme state.
- **TODO:** Connect the CSS variables to the active theme and update the starter test.

## 2026-12-29 — Theme modes

- **Did:** Checked the switcher and stylesheet against Feature 5.
- **Options considered:** Manual light/dark selection with or without a system mode.
- **Decision & justification:** The student dropped the optional mode — «не нужен system». Feature 5 requires light and dark.
- **Verification:** ThemeType matches the two options. In Chromium, switching dark → light → dark changed the background and text colors in both directions. The starter unit test still fails because it renders App outside ThemeProvider.
- **Skills used:** /composition-review
- **Review:** Confirmed the missing provider in the test tree and identified the outdated heading assertion and document attribute lifetime across unmounts.

## 2026-12-29 — Navigation setup

- **Options considered:** React Router, TanStack Router or local view state. Compared URL behavior and hosting setup. Reading: docs/router.md, Basic Routing.
- **Decision & justification:** Declined by student — asked which option requires the least setup. Choice and rationale pending.

## 2026-12-29 — Navigation after Vercel deployment

- **Did:** Checked the deployed static site. A direct request to /cart returned HTTP 404.
- **Options considered:** Browser history, hash navigation or local view state. Compared direct links and hosting setup. See docs/router.md, Basic Routing.
- **Decision & justification:** Declined by student — asked the coach to pick the most advantageous router after deployment. Choice pending.

## 2026-12-29 — Router choice

- **Did:** Recorded the student's choice for navigation.
- **Options considered:** React Router, TanStack Router or local view state. Compared URL behavior, setup and familiarity. See docs/router.md, Basic Routing.
- **Decision & justification:** The student chose TanStack Router to learn a new library.

## 2026-12-29 — Route definitions

- **Options considered:** File-based routing with a generated route tree or code-based routing with explicit route definitions.
- **Decision & justification:** The student chose code-based routing («программную»). The reason for this preference is pending.
- **TODO:** Sketch the shared layout and child routes.

## 2026-12-29 — Shared layout

- **Did:** Identified the shared and route-specific UI for / and /cart.
- **Options considered:** Keep elements in the shared layout or render them in the child route.
- **Decision & justification:** «корзина остается, тема остается, меняется надпись minishop и пропадают товары». Cart and the theme switcher stay visible across navigation.
- **Concepts explained:** Outlet renders the changing part of the layout.
- **TODO:** Extract the catalog list and keep product data available to Cart on both routes.

## 2026-12-29 — Switch to React Router

- **Options considered:** React Router declarative routes and TanStack Router code-based and file-based routes. Compared setup and route typing. See docs/router.md, Basic Routing.
- **Decision & justification:** The student chose React Router for ease and speed of setup — «Проще и быстрее чем Tanstack».
- **TODO:** Connect the shared layout and child routes.

## 2026-12-29 — BrowserRouter

- **Options considered:** BrowserRouter and HashRouter. Compared URL formats and direct navigation on Vercel. See docs/router.md, Basic Routing.
- **Did:** The student wrapped App in BrowserRouter inside ThemeProvider.
- **Decision & justification:** BrowserRouter — «для читабельности роута и простоты настройки с browserrouter».
- **TODO:** Define the routes and verify direct visits to /cart after configuring the SPA fallback.

## 2026-12-29 — Shared cart during navigation

- **Did:** Verified local navigation between the catalog and cart. The cart retained its contents, but the summary disappeared on the catalog page.
- **Options considered:** Route-specific cart or a shared parent with an Outlet for the changing content.
- **Decision & justification:** The student chose Outlet to keep the cart visible while navigating, as planned earlier.
- **TODO:** Verify the shared view and direct visits after deployment. Unit and E2E strategy remain unresolved (not student's call) — those decisions have not been reached.

## 2026-12-29 — Shared cart verification

- **Did:** The student moved Cart into Layout. Verified one mug and a total of 12 BYN on both routes, after reload and on return to the catalog.
- **Options considered:** Rendering a second Cart, removing the route, or matching /cart with an empty outlet.
- **Decision & justification:** Keep the cart visible while only the catalog disappears on /cart.
- **Concepts explained:** Matching a child route with a null element still renders its parent layout.
- **TODO:** Decide how to cover store actions and component behavior.

## 2026-12-29 — Testing product addition

- **Did:** Chose the first scenario for App.test.tsx.
- **Options considered:** Call the Zustand action directly or click through the rendered app and check the visible result. See docs/README.md, Unit testing strategy.
- **Decision & justification:** Start with the rendered app — «первый способ не проверяет отрендеренный результат на странице».
- **Concepts explained:** A direct store test checks state transitions. A component integration test also exercises the event handler and UI updates.
- **TODO:** Write the interaction test. Separate store and theme tests and E2E scope remain open.

## 2026-12-30 — Cart test isolation

- **Did:** Verified the single-mug interaction test and discussed resetting the cart between tests.
- **Options considered:** Reset in beforeEach or afterEach. See docs/README.md, Unit testing strategy.
- **Decision & justification:** The student chose beforeEach. Reason pending clarification.
- **Concepts explained:** Clearing localStorage leaves the existing Zustand store in memory.
- **TODO:** Confirm the reason and verify that adding two mugs gives 24 BYN independently of test order.

## 2026-12-30 — Shared App render

- **Did:** The student moved rendering into beforeEach after resetting the store. All three tests passed.
- **Options considered:** A renderApp helper or a shared beforeEach, considering different initial routes.
- **Decision & justification:** Student chose beforeEach — «ни один тест не может обойтись без провайдеров, иначе будут падать с ошибками» (App tests).
- **Concepts explained:** Shared setup and per-test route configuration.
- **TODO:** Address regexp warnings and check exact totals.

## 2026-12-30 — Cart interaction tests

- **Did:** Verified all five App tests, including adding two mugs, decreasing the quantity and removing a mug. Coverage thresholds and lint passed.
- **Options considered:** Inline setup and clicks or shared helpers for repeated interactions.
- **Decision & justification:** The student kept the common providers in beforeEach via initApp and extracted addTwoCups. All current App tests need the providers.
- **Concepts explained:** Awaiting asynchronous clicks, typing the user session and distinguishing the cart entry from the same product in the catalog.
- **TODO:** Cover the store and theme separately. E2E scope remains unresolved (not student's call) pending discussion.

## 2026-12-31 — Cart store tests

- **Did:** Verified seven Zustand tests grouped by action, including an unknown ID, decrementing the last unit and removing one of two products.
- **Options considered:** Exercise actions through App or call them directly via getState(). Compared rendered totals and the contents of productsCount.
- **Decision & justification:** The student kept UI tests for rendered results and added direct state checks. The reason for the additional store suite was not separately discussed.
- **Concepts explained:** Reading fresh snapshots after actions, comparing arrays by value and sharing beforeEach across suites.
- **TODO:** Cover the theme and discuss Playwright journeys and isolation.

## 2026-12-31 — Theme interaction test

- **Did:** Verified the default dark theme and the change to light on the root element after selecting Light.
- **Options considered:** Exercise useTheme with renderHook or interact with the select in ThemeSwitcher. See docs/README.md, Unit testing strategy.
- **Decision & justification:** ThemeSwitcher — «чтобы протестировать пользовательский сценарий, что происходит по клику».
- **Concepts explained:** Selecting an option and checking the effect of the theme change.
- **TODO:** Decide Playwright scenarios and test isolation.

## 2026-12-31 — Playwright test structure

- **Did:** Implemented ShopPage and verified six Chromium scenarios covering the heading, adding a mug, changing quantity, navigation and reload, default theme and theme switching.
- **Options considered:** Inline locators or a page object. Compared repetition, number of actions and maintenance cost. See docs/README.md, E2E scope & structure.
- **Decision & justification:** Page Object Model — «у нас мало действий и они часто повторяются».
- **Concepts explained:** Reload preserves localStorage within one browser context. Each new test starts with isolated storage.
- **TODO:** Verify the deployed build and update the PR.
