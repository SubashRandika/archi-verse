import { act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { usePreferencesStore } from "@/features/preferences/preferences-store";
import { useProgressStore } from "@/features/progress/progress-store";
import { apiGatewayText } from "@/test/module-text";
import { renderInStudio } from "@/test/render";
import { PlaybackDock } from "@/features/playback/playback-dock";
import type { StudioSessionStore } from "@/features/studio/session-store";
import { useStudioSessionStore } from "@/features/studio/studio-session";
import { InspectorPanel } from "./inspector-panel";

const inspector = () => <InspectorPanel text={apiGatewayText} />;

/** The panel with access to its session, to play the part of the 3D scene. */
function renderWithSession(initialStepIndex: number) {
  let session!: StudioSessionStore;
  function Probe() {
    session = useStudioSessionStore();
    return null;
  }
  renderInStudio(
    <>
      <Probe />
      {inspector()}
    </>,
    { initialStepIndex },
  );
  return session;
}

describe("InspectorPanel", () => {
  it("explains the step in simple words with a real-life example, by default", () => {
    renderInStudio(inspector());
    expect(screen.getByText("Step 1 of 12")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "Meet the client" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "In simple words" })).toHaveTextContent(
      /This is the browser/,
    );
    expect(screen.getByRole("region", { name: "Like in real life" })).toHaveTextContent(/pizza/);
    expect(screen.getByText(/Everything else waits for it to ask/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Beginner" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });

  it("follows the animation in the watch list", () => {
    const session = renderWithSession(4);
    const watch = screen.getByRole("region", { name: "Watch in the scene" });
    const states = () =>
      within(watch)
        .getAllByRole("listitem")
        .map((item) => item.dataset.when);
    const count = states().length;
    expect(new Set(states())).toEqual(new Set(["next"]));

    act(() => session.getState().play());
    expect(states()[0]).toBe("now");
    expect(within(watch).getAllByRole("listitem")[0]).toHaveAttribute("aria-current", "step");

    act(() => session.getState().completeStep(4));
    expect(states()).toEqual(Array(count).fill("past"));

    act(() => session.getState().goToStep(5));
    expect(states()[0]).toBe("now");
  });

  it("opens a part from its name in the text, and lights it while pointed at", async () => {
    const user = userEvent.setup();
    const session = renderWithSession(8);
    const name = within(screen.getByRole("region", { name: "Watch in the scene" })).getByRole(
      "button",
      { name: "PostgreSQL" },
    );

    await user.hover(name);
    expect(session.getState().hoveredId).toBe("postgres");

    await user.click(name);
    expect(session.getState().hoveredId).toBeNull();
    expect(session.getState().selectedId).toBe("postgres");
    expect(screen.getByRole("heading", { level: 2 })).toHaveFocus();
  });

  it("folds the words to know until asked", async () => {
    const user = userEvent.setup();
    renderInStudio(inspector());
    const toggle = screen.getByRole("button", { name: "Words to know (3)" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("region", { name: "Words to know" })).not.toBeInTheDocument();

    await user.click(toggle);

    expect(screen.getByRole("region", { name: "Words to know" })).toHaveTextContent(
      "CORS preflight",
    );
  });

  it("switches to the advanced explanation and its example without changing the step", async () => {
    const user = userEvent.setup();
    renderInStudio(inspector());

    await user.click(screen.getByRole("button", { name: "Advanced" }));

    expect(screen.getByRole("region", { name: "How it works" })).toHaveTextContent(
      /not a CORS “simple request”/,
    );
    expect(screen.getByRole("region", { name: "Example" })).toHaveTextContent(
      "Access-Control-Max-Age: 600",
    );
    expect(screen.getByRole("heading", { level: 2, name: "Meet the client" })).toBeInTheDocument();
  });

  it("switches to Sinhala, keeping technical terms in English", async () => {
    const user = userEvent.setup();
    renderInStudio(inspector(), { initialStepIndex: 4 });

    await user.click(screen.getByRole("button", { name: "සිංහල" }));

    expect(usePreferencesStore.getState().locale).toBe("si");
    expect(screen.getByRole("complementary")).toHaveAttribute("lang", "si");
    expect(screen.getByRole("region", { name: "සරලව කිව්වොත්" })).toHaveTextContent(
      /gateway එක ඔබේ අවසර පත්‍රය පරීක්ෂා කරනවා/,
    );
    await user.click(screen.getByRole("button", { name: "දැනගන්න ඕන වචන (4)" }));
    expect(screen.getByRole("region", { name: "දැනගන්න ඕන වචන" })).toHaveTextContent("JWKS");
  });

  it("shows the real message on request", async () => {
    const user = userEvent.setup();
    renderInStudio(inspector(), { initialStepIndex: 6 });

    await user.click(screen.getByRole("button", { name: "Show the real message" }));

    const message = screen.getByRole("region", { name: "Message in flight" });
    expect(message).toHaveTextContent("The request the gateway forwards to Orders");
    expect(message).toHaveTextContent("X-User-Id: u_7f3a");
  });

  it("opens a part from the step and goes back to the step", async () => {
    const user = userEvent.setup();
    renderInStudio(inspector(), { initialStepIndex: 4 });
    const parts = screen.getByRole("region", { name: "Parts in this step" });
    expect(within(parts).queryByRole("button", { name: /Internet/ })).not.toBeInTheDocument();

    await user.click(within(parts).getByRole("button", { name: "Identity provider" }));

    // Focus follows the learner into the part's view.
    expect(screen.getByRole("heading", { level: 2, name: "Identity provider" })).toHaveFocus();
    expect(screen.getByRole("region", { name: "Like in real life" })).toHaveTextContent(
      /ticket office/,
    );
    expect(screen.getByRole("region", { name: "What it does" })).toBeInTheDocument();

    // Advanced shows the technical details of the same part.
    await user.click(screen.getByRole("button", { name: "Advanced" }));
    expect(screen.getByText("Keycloak")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Back to step 5" }));
    expect(screen.getByRole("heading", { level: 2, name: "Authentication" })).toBeInTheDocument();
    // ...and returns to the button that opened the part.
    expect(
      within(screen.getByRole("region", { name: "Parts in this step" })).getByRole("button", {
        name: "Identity provider",
      }),
    ).toHaveFocus();
  });

  it("offers a scenario and completion at the end of the main path", async () => {
    const user = userEvent.setup();
    renderInStudio(inspector(), { initialStepIndex: 11 });
    const finish = screen.getByRole("region", {
      name: "You’ve reached the end of the main path",
    });

    await user.click(within(finish).getByRole("button", { name: /^Completed/ }));
    expect(useProgressStore.getState().concepts["api-gateway"]?.status).toBe("completed");

    await user.click(
      within(finish).getByRole("button", { name: "Try a scenario: 401 Unauthorized" }),
    );
    expect(screen.getByText("Scenario: 401 Unauthorized · Step 1 of 3")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: "An expired token arrives" }),
    ).toBeInTheDocument();
  });

  it("offers the next scenario or the way back at the end of a scenario", async () => {
    const user = userEvent.setup();
    renderInStudio(
      <>
        <PlaybackDock />
        {inspector()}
      </>,
      { initialStepIndex: 11 },
    );
    const timeline = () => screen.getByRole("list", { name: "Timeline" });
    const endOfScenario = () => screen.getByRole("region", { name: "End of this scenario" });

    await user.click(screen.getByRole("button", { name: "Try a scenario: 401 Unauthorized" }));
    expect(screen.queryByRole("region", { name: "End of this scenario" })).not.toBeInTheDocument();

    await user.click(within(timeline()).getByRole("button", { name: /^Step 3:/ }));
    await user.click(
      within(endOfScenario()).getByRole("button", {
        name: "Next scenario: 429 Too Many Requests",
      }),
    );
    expect(screen.getByRole("heading", { level: 2, name: "A burst of requests" })).toBeVisible();

    await user.click(within(timeline()).getByRole("button", { name: /^Step 3:/ }));
    await user.click(
      within(endOfScenario()).getByRole("button", { name: "Back to the main path" }),
    );
    // 429 branches from step 6, Rate limiting.
    expect(screen.getByRole("heading", { level: 2, name: "Rate limiting" })).toBeVisible();
  });

  it("brings what comes next to the top once the last step has played", () => {
    const session = renderWithSession(11);
    const order = () =>
      screen.getAllByRole("region").map((region) => region.getAttribute("aria-label"));
    // The card is the only region named by its heading instead of a label.
    expect(order().at(-1)).toBeNull();

    act(() => session.getState().play());
    act(() => session.getState().completeStep(11));
    expect(order()[0]).toBeNull();
  });

  it("does not move what comes next while it holds the focus", () => {
    const session = renderWithSession(11);
    act(() => session.getState().play());
    const button = screen.getByRole("button", { name: "Try a scenario: 401 Unauthorized" });
    act(() => button.focus());
    act(() => session.getState().completeStep(11));
    expect(button).toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it("does not allow both levels to be deselected", async () => {
    const user = userEvent.setup();
    renderInStudio(inspector());

    await user.click(screen.getByRole("button", { name: "Beginner" }));

    expect(screen.getByRole("button", { name: "Beginner" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
