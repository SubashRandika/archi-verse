import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderInStudio } from "@/test/render";
import { PlaybackDock } from "./playback-dock";

const controls = () => screen.getByRole("region", { name: "Playback controls" });
const currentStepTitle = () =>
  within(screen.getByRole("list", { name: "Timeline" })).getByRole("button", { current: "step" });

describe("PlaybackDock", () => {
  const { ResizeObserver } = window;
  afterEach(() => {
    window.ResizeObserver = ResizeObserver;
  });

  it("starts on the first step of the main path, grouped in four chapters", () => {
    renderInStudio(<PlaybackDock />);
    // Step changes are announced with the position and the title.
    expect(within(controls()).getByText("Step 1 of 12: Meet the client")).toBeInTheDocument();
    expect(currentStepTitle()).toHaveAccessibleName("Step 1: Meet the client");
    expect(screen.getByRole("list", { name: "Timeline" })).toHaveTextContent(
      /The request.*The gateway.*The backend.*The return trip/,
    );
  });

  it("toggles between play and pause", async () => {
    const user = userEvent.setup();
    renderInStudio(<PlaybackDock />);

    await user.click(screen.getByRole("button", { name: "Play" }));
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Pause" }));
    expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument();
  });

  it("moves between steps and disables navigation at the ends", async () => {
    const user = userEvent.setup();
    renderInStudio(<PlaybackDock />);

    expect(screen.getByRole("button", { name: "Previous step" })).toBeDisabled();
    await user.click(screen.getByRole("button", { name: "Next step" }));
    expect(currentStepTitle()).toHaveAccessibleName("Step 2: Anatomy of an HTTP request");
    expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Step 12: The full lifecycle" }));
    expect(screen.getByRole("button", { name: "Next step" })).toBeDisabled();
    expect(controls()).toHaveTextContent("The return trip");
  });

  it("restarts from the first step", async () => {
    const user = userEvent.setup();
    renderInStudio(<PlaybackDock />, { initialStepIndex: 6 });

    await user.click(screen.getByRole("button", { name: "Restart" }));

    expect(currentStepTitle()).toHaveAccessibleName("Step 1: Meet the client");
  });

  it("shows every scenario as a branch, and returns to the main path at any stop", async () => {
    const user = userEvent.setup();
    renderInStudio(<PlaybackDock />);

    // The path being played is "Timeline"; the others go by their own name.
    await user.click(screen.getByRole("button", { name: "Scenario, 401 Unauthorized" }));
    expect(
      within(controls()).getByText("Step 1 of 3: An expired token arrives"),
    ).toBeInTheDocument();
    expect(currentStepTitle()).toHaveAccessibleName("Step 1: An expired token arrives");
    expect(screen.getByRole("button", { name: "Scenario, 401 Unauthorized" })).toHaveAttribute(
      "aria-current",
      "true",
    );

    const mainPath = screen.getByRole("list", { name: "Main path" });
    await user.click(within(mainPath).getByRole("button", { name: "Step 5: Authentication" }));
    expect(currentStepTitle()).toHaveAccessibleName("Step 5: Authentication");
    expect(
      within(screen.getByRole("list", { name: "Scenario: 401 Unauthorized" })).getAllByRole(
        "button",
      ),
    ).toHaveLength(3);
  });

  it("becomes one line with scenario buttons in a narrow studio", async () => {
    window.ResizeObserver = class {
      constructor(private notify: ResizeObserverCallback) {}
      observe() {
        this.notify([{ contentRect: { width: 354 } } as ResizeObserverEntry], this);
      }
      unobserve() {}
      disconnect() {}
    };
    const user = userEvent.setup();
    renderInStudio(<PlaybackDock />);
    expect(screen.queryByRole("list", { name: /^Scenario: / })).not.toBeInTheDocument();
    const mainPath = screen.getByRole("button", { name: "Main path" });
    expect(mainPath).toHaveAttribute("aria-current", "true");

    await user.click(screen.getByRole("button", { name: "Scenario, 401 Unauthorized" }));
    expect(currentStepTitle()).toHaveAccessibleName("Step 1: An expired token arrives");

    // Back to the stop the scenario branches from.
    await user.click(mainPath);
    expect(currentStepTitle()).toHaveAccessibleName("Step 5: Authentication");
    expect(mainPath).toHaveFocus();
  });

  it("shows how much of the current step has played, also on the last one", async () => {
    const user = userEvent.setup();
    renderInStudio(<PlaybackDock />);
    expect(screen.getByTestId("step-progress")).toHaveStyle({ transform: "scaleX(0)" });
    await user.click(screen.getByRole("button", { name: "Step 12: The full lifecycle" }));
    expect(within(currentStepTitle()).getByTestId("step-progress")).toBeInTheDocument();
  });

  it("changes the playback speed", async () => {
    const user = userEvent.setup();
    renderInStudio(<PlaybackDock />);

    await user.click(screen.getByRole("button", { name: "Playback speed, 1×" }));
    await user.click(await screen.findByRole("menuitemradio", { name: "2×" }));

    expect(screen.getByRole("button", { name: "Playback speed, 2×" })).toBeInTheDocument();
  });
});
