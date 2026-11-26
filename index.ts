import {
  ifApp,
  ifVar,
  layer,
  map,
  rule,
  toSetVar,
  writeToProfile,
} from "karabiner.ts";

writeToProfile("CAPS profile", [
  // 1. Toggle safari_nav when NOT in nav-layer using Ctrl + Esc
  rule(
    "Toggle Safari Nav (Outside Nav Layer: Ctrl+Esc)",
    ifApp("^com\\.apple\\.Safari$"),
    ifVar("nav-layer", 1).unless(),
  ).manipulators([
    map("escape", "control")
      .condition(ifVar("safari_nav", 1))
      .to(toSetVar("safari_nav", 0)),
    map("escape", "control").to(toSetVar("safari_nav", 1)),
  ]),

  // 2. Direct Vim arrows and tab keys in Safari when safari_nav == 1
  rule(
    "Safari Direct Vim & Tab Keys",
    ifApp("^com\\.apple\\.Safari$"),
    ifVar("safari_nav", 1),
  ).manipulators([
    map("h").to("left_arrow"),
    map("j").to("down_arrow"),
    map("k").to("up_arrow"),
    map("l").to("right_arrow"),
    map("i").to("page_up"),
    map("o").to("page_down"),
    map("u").to("home"),
    map("p").to("end"),
    map("period").to("tab", "control"),
    map("comma").to("tab", ["control", "shift"]),
    map("t").to("t", "command"),
    map("t", "shift").to("t", ["command", "shift"]),
    map("w").to("w", "command"),
  ]),

  // 3. Caps Lock nav-layer: Pause toggles safari_nav inside the layer
  layer("caps_lock", "nav-layer")
    .modifiers("??")
    .configKey((capsLock) => capsLock.toIfAlone("escape"), true)
    .manipulators([
      map("n")
        .condition(ifVar("safari_nav", 1))
        .to(toSetVar("safari_nav", 0)),
      map("n").to(toSetVar("safari_nav", 1)),
      map("h").to("left_arrow"),
      map("j").to("down_arrow"),
      map("k").to("up_arrow"),
      map("l").to("right_arrow"),
    ]),
]);
