import { View, div } from "gpui-kit";
import { checking, closeOverlay, focused, hc, notify, openOverlay, props, run, spaces } from "herdr";

export default class LazygitPopup extends View {
  init() {
    const options = props();
    if (checking() || !options?.overlay) return;
    this.launch(options.overlay);
  }

  async launch(launcher) {
    const current = focused();
    const space = spaces().find((item) => item.active);
    const cwd = current?.cwd || space?.folder;
    const args = ["run", "--bg", "--rm", "--json", "--no-parent", "--no-notify"];
    if (space?.machine) args.push("--on", space.machine);
    if (cwd) args.push("--cwd", cwd);
    args.push("--", "lazygit");

    let terminal;
    try {
      const result = await hc(args);
      if (result.code !== 0) throw new Error(result.stderr.trim() || "Could not start Lazygit.");
      terminal = JSON.parse(result.stdout).address;
      if (!terminal) throw new Error("Herdr did not return a terminal address.");
      // Closing a dialog restores focus. Dismiss the launcher before focusing its replacement.
      closeOverlay(launcher);
      openOverlay({
        kind: "dialog",
        modal: true,
        width: 0.85,
        height: 0.85,
        layout: { type: "block", content: { terminal } },
      });
    } catch (error) {
      if (terminal) await run("terminal.kill", { terminal });
      notify({ title: "Could not open Lazygit", body: error.message, level: "error" });
      closeOverlay(launcher);
    }
  }

  render() {
    return div().p(12).child("Opening Lazygit…");
  }
}
