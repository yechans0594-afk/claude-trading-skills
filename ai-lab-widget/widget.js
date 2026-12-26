// AI lab house: a cutaway pixel house. Each tap carries the demo idea 1 floor up; the lit room is where it is now.
const M = Modifier, P = ColorProvider;
const O = { shell: P("#7FD3F8", "#1B2450"), ink: P("#3B2723", "#FFF1DC"), key: "#B8325F", onKey: "#FFFFFF" };
const ROOM = P("#F3D9CC", "#3B427A"), LIT = "#FFE27A", LIT_INK = "#3B2723", WOOD = P("#6D4A40", "#0F1534"), SOIL = "#5A3A30", KEY = ["#B8325F", "#3A0A1E", "#FFFFFF"];
const LAWN = ["a.aa.a..", "aaaaaaaa", "bbabbbab", "bbbbbbbb"], LAWN_INKS = { a: "#5DA453", b: SOIL };
// From the lobby up. job: long and short. go: what the button does there.
const FLOORS = [
  { name: "Lobby", job: ["Sorting your idea", "Sorting it"], go: "Send up" },
  { name: "Planning", job: ["Plan needs your yes", "Your yes?"], go: "Approve" },
  { name: "Design", job: ["Drawing the screens", "Drawing it"], go: "Send up" },
  { name: "Workshop", job: ["Writing the code", "Coding it"], go: "Send up" },
  { name: "Test lab", job: ["Hunting for bugs", "Testing it"], go: "Send up" },
  { name: "Roof", job: ["Ready to launch", "Ready"], go: "Launch" },
];
const REST = ["Sorts the ideas", "Writes the plan", "Draws the screens", "Writes the code", "Hunts for bugs", "Launches the app"];

const paint = (d, parts) => parts.flat(20).forEach(part => part && part(d));
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...more });
const mono = (text, size, color, m = M, more) => say(text, size, FontWeight.Black, color, m, { fontFamily: FontFamily.Monospace, ...more });
const slim = (text, size, color, m = M, more) => say(text, size, FontWeight.Bold, color, m, { fontFamily: FontFamily.Condensed, letterSpacing: 0.4, ...more });
const shell = (O, ...kids) => MaterialTheme({ colorScheme: { primary: O.key, onPrimary: O.onKey } }, Surface({ color: O.shell, contentColor: O.ink }, Column(M.fillMaxSize(), ...kids)));
const band = (m, ...parts) => Canvas(m.clip(RectangleShape), { autoMirror: true }, d => paint(d, parts));
const fit = (m, w, h, says, ...parts) => Canvas(m, { viewport: [w, h], contentDescription: says }, d => paint(d, parts));
const form = (svg, color) => d => d.drawPath({ path: Path(svg), color });
const notch = (fill, rim, t = 3) => [Box(M.matchParentSize().padding({ horizontal: t }).background(rim)), Box(M.matchParentSize().padding({ vertical: t }).background(rim)), Box(M.matchParentSize().padding(t).background(fill))];
const key8 = (says, onClick, [fill, side, ink], m = M) => Box(m.height(42).clickable(onClick), { contentAlignment: Alignment.Center }, Box(M.matchParentSize().padding({ horizontal: 3, top: 6 }).background(side)), Box(M.matchParentSize().padding({ bottom: 4 }), notch(fill, fill)), Box(M.padding({ bottom: 4 }), mono(says, 15, ink)));
const sprite = (rows, inks, x = 0, y = 0, half = false, u = 1) => { const runs = {}, open = {}; (half ? rows.map(r => r + [...r].reverse().join("")) : rows).forEach((r, j) => { for (const m of r.matchAll(/([^.])\1*/g)) { const id = m.index + "," + m[0], b = open[id]; if (b?.[1] + b?.[3] === j) b[3]++; else (runs[m[1]] ??= []).push(open[id] = [m.index, j, m[0].length, 1]); } });
  return Object.entries(runs).map(([c, all]) => Array.from({ length: Math.ceil(all.length / 38) }, (_, i) => form(all.slice(i * 38, i * 38 + 38).map(([a, b, w, h]) => "M" + (x + a * u) + " " + (y + b * u) + "h" + (w + 0.04) * u + "v" + (h + 0.04) * u + "H" + (x + a * u) + "z").join(""), inks[c]))); };
const stage = (m, w, h, says, ...parts) => Box(m.clip(RectangleShape), { contentAlignment: Alignment.BottomCenter }, fit(M.aspectRatio(w / h).clip(RectangleShape), w, h, says, ...parts));
const tiles8 = (W, rows, inks, u = 4) => { const w = rows[0].length, n = Math.ceil(W / (w * u)); return band(M.fillMaxWidth().height(rows.length * u), sprite(rows.map(r => r.repeat(n)), inks, 0, 0, false, u)); };

// The helpers, left halves, 12 x 12: a frog, an owl, a cat, a bear in a hard hat, a rabbit, a penguin with a scarf.
const HELPERS = [
  [["......", "......", ".aaa..", "awwa..", "awkaaa", "aaaaaa", "aaaaaa", "aakkkk", "aallll", "aallll", "aaaaaa", "aaa.aa"], { a: "#3F9A4A", l: "#D9F2B4" }],
  [["a.....", "aa.aaa", "aaaaaa", "awwwaa", "awkwaa", "awwwao", "aaaaao", "aallll", "aallll", ".allll", ".aaaaa", "...oo."], { a: "#7C5AB8", l: "#D9C8F5", o: "#F49A3A" }],
  [["a.....", "aa....", "aaaaaa", "aaaaaa", "aakaaa", "aakaap", "aaawww", ".aawww", "..aaaa", ".aalll", ".aalll", ".aaa.."], { a: "#E8792B", l: "#FFE3C4", p: "#A82A4A" }],
  [["...yyy", "..yyyy", "..yyyy", ".yyyyy", "aaaaaa", "aaaaaa", ".akaaa", ".aaall", ".aallk", "aaaall", "aaaaaa", ".aaa.."], { a: "#8A5A3E", l: "#F2D3B0", y: "#F2A900" }],
  [[".aa...", ".ap...", ".ap...", ".aaa..", ".aaaaa", "aaaaaa", "aakaaa", "aakaap", "aaaaaa", ".aaaaa", "aaawww", ".aaa.."], { a: "#4F8FD0", p: "#FFB3CC" }],
  [["......", "..aaaa", ".aaaaa", "aawwaa", "awwwww", "awkwwo", "awwwoo", "rrrrrr", "aawwww", "aawwww", ".aawww", "..ooo."], { a: "#2F4A78", o: "#F49A3A", r: "#D83A4A" }],
];
const ink = own => ({ w: "#FFFFFF", k: "#2A1A18", ...own });
// What stands in each room, 10 x 10: letters, a board of notes, an easel, a screen of code, a flask, the rocket.
const THINGS = [
  ["..........", ".wwwwwwww.", ".wkwwwwkw.", ".wwkwwkww.", ".wwwkkwww.", ".wwwwwwww.", "cccccccccc", "cccccccccc", "cc.cccc.cc", "cccccccccc"],
  ["cccccccccc", "cwwwwwwwwc", "cwyywppwwc", "cwyywppwwc", "cwwwwwwwwc", "cwbbwyywwc", "cwbbwyywwc", "cccccccccc", ".c......c.", ".c......c."],
  ["....cc....", ".wwwwwwww.", ".wppppwww.", ".wppppbbw.", ".wwwwwbbw.", ".wyyywbbw.", ".wwwwwwww.", "cccccccccc", "..c.cc.c..", ".c..cc..c."],
  ["cccccccccc", "cnnnnnnnnc", "cnyyynnnnc", "cnnngggnnc", "cnppnnnnnc", "cnnnnnnnnc", "cccccccccc", "....cc....", "..cccccc..", "cccccccccc"],
  ["...cccc...", "....cc....", "...cwwc...", "...cwwc...", "..cwwwwc..", "..cbbbbc..", ".cbbwbbbc.", ".cbbbbwbc.", ".cbbbbbbc.", ".cccccccc."],
  ["....rr....", "...rrrr...", "...wwww...", "...wbbw...", "...wbbw...", "...wwww...", "..rwwwwr..", ".rrwwwwrr.", ".r.wwww.r.", "...nnnn..."],
];
const THING_INKS = { w: "#FFFFFF", k: "#3B2723", c: "#8A5A3E", y: "#F2B71F", p: "#F0709A", b: "#3FA7C4", n: "#25405C", g: "#8FE0C0", r: "#D83A4A" };
const FLAME = ["yyyy", ".yy.", ".rr."], PARCEL = ["ppwwpp", "wwwwww", "ppwwpp", "ppwwpp"], PARCEL_INKS = { p: "#D8336B", w: "#FFFFFF" };
const helper = (i, x, y) => sprite(HELPERS[i][0], ink(HELPERS[i][1]), x, y, true);

widget = {
  initialState: { at: 0 },   // 0 to 5: the floor of the idea. 6: launched
  actions: { next(ctx) { ctx.state.at = ctx.state.at >= 6 ? 0 : ctx.state.at + 1; } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, at = Math.max(0, Math.min(6, ctx.state.at)), up = at === 6, i = Math.min(at, 5), now = FLOORS[i], rest = M.weight(1).fillMaxSize();
    const job = short => (up ? (short ? "Lift-off" : "Your app took off") : now.job[short ? 1 : 0]), title = up ? "Launched" : now.name;
    const head = (room, withJob, most = 28, m = M) => Column(m, { verticalArrangement: Arrangement.spacedBy(2) }, slim("AI LAB HOUSE", 14, O.ink), mono(title.toUpperCase(), Math.min(most, Math.floor(room / 5.4)), O.ink), withJob && slim(job(room < 150), 16, O.ink));
    const key = m => key8(up ? "New idea" : now.go, action("next"), KEY, m);
    const soil = Box(M.fillMaxWidth().background(SOIL), { contentAlignment: Alignment.TopCenter }, Column(M.fillMaxWidth(), { horizontalAlignment: Alignment.CenterHorizontally }, tiles8(W, LAWN, LAWN_INKS, 3), key(M.fillMaxWidth().padding({ horizontal: 14, bottom: 12 }))));
    // The helper at work beside its thing, and the idea over it.
    const scene = m => stage(m, 25, 15, null, helper(i, 0, 3), up ? [sprite(THINGS[5], THING_INKS, 14, 0), sprite(FLAME, { y: "#F2B71F", r: "#D83A4A" }, 17, 10)] : sprite(THINGS[i], THING_INKS, 14, 5), !up && sprite(PARCEL, PARCEL_INKS, 16, 0));
    // The cutaway house: the roof on top, 1 room a floor.
    const house = (m, lines, things, slender) => Column(m.background(WOOD).padding(3), { verticalArrangement: Arrangement.spacedBy(3) }, [5, 4, 3, 2, 1, 0].map(n => {
      const lit = n === i, c = lit ? LIT_INK : O.ink;
      return Row(M.weight(1).fillMaxWidth().background(lit ? LIT : ROOM).padding({ horizontal: slender ? 3 : 5 }), { verticalAlignment: Alignment.CenterVertically },
        stage(M.width(lines ? 40 : slender ? 18 : 22).fillMaxHeight().padding({ top: 2 }), 12, 12, null, helper(n, 0, 0)),
        Column(M.weight(1).padding({ start: lines ? 10 : slender ? 4 : 5 }), slim(lit && !lines ? job(true) : FLOORS[n].name.toUpperCase(), lines ? 16 : slender ? 13 : 14, c, M, { letterSpacing: 0 }), lines && slim(lit ? job(W < 320) : REST[n], 14, c, M, { letterSpacing: 0 })),
        lit && !up && things && fit(M.size(22, 15).padding({ end: 4 }), 6, 4, "Your idea is here", sprite(PARCEL, PARCEL_INKS)),
        things && !(n === 5 && up) && stage(M.width(lines ? 38 : 24).fillMaxHeight().padding({ top: 2 }), 10, 10, null, sprite(THINGS[n], THING_INKS)));
    }));
    if (ctx.size === "wide" && H < 160) return shell(O, Row(rest.padding({ horizontal: 16, top: 8 }), { verticalAlignment: Alignment.CenterVertically, horizontalArrangement: Arrangement.spacedBy(10) }, W >= 320 && scene(M.width(96).fillMaxHeight()), head(W - 32 - 110 - (W >= 320 ? 106 : 0), false, 24, M.weight(1)), key(M.width(100))), tiles8(W, LAWN, LAWN_INKS, 3));
    if (ctx.size === "wide") { const side = Math.round((W - 40) / 2);
      return shell(O, Row(rest.padding({ horizontal: 14, top: 14 }), { horizontalArrangement: Arrangement.spacedBy(12) },
        Column(M.weight(1).fillMaxHeight(), head(side, false), H >= 196 ? scene(M.weight(1).fillMaxWidth().padding({ vertical: 6 })) : Spacer(M.weight(1)), key(M.fillMaxWidth().padding({ bottom: 6 }))),
        house(M.width(side).fillMaxHeight(), false, side >= 150, side < 140)), tiles8(W, LAWN, LAWN_INKS, 3)); }
    if (ctx.size === "small") {   // the house is a column of 6 windows, the lit one is the floor
      const windows = Column(M.width(20).fillMaxHeight().background(WOOD).padding(3).semantics({ contentDescription: "Floor " + (i + 1) + " of 6" }), { verticalArrangement: Arrangement.spacedBy(2) }, [5, 4, 3, 2, 1, 0].map(n => Box(M.weight(1).fillMaxWidth().background(n === i ? LIT : ROOM))));
      return shell(O, head(W - 28, H >= 190, 26, M.padding({ horizontal: 14, top: 12 })), Row(rest.padding({ horizontal: 14, top: 6 }), { horizontalArrangement: Arrangement.spacedBy(8) }, windows, scene(rest)), soil); }
    const lines = W >= 250 && H >= 400;
    const eaves = H >= 340 && band(M.fillMaxWidth().padding({ horizontal: 14, top: 8 }).height(16), form("M16 0H" + (W - 44) + "L" + (W - 28) + " 16H0z", "#C8603F"), form("M10 6H" + (W - 38) + "l2 2H8z", "#8E3D26"));
    return shell(O, head(W - 28, false, 34, M.padding({ horizontal: 14, top: 14 })), eaves, house(rest.padding({ horizontal: 14, top: eaves ? 0 : 8 }), lines, W >= 170, W < 160), soil);
  },
};
