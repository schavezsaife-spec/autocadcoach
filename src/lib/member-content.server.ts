// SERVER ONLY. Members-only lesson and project content. It is sent to the
// browser only through src/lib/member-content.functions.ts, after the
// caller is verified as signed in. Never import this file from client code.

import extrudeAction from "@/assets/extrude_action.png.asset.json";
import keychainHero from "@/assets/starter-keychain.webp";
import roomLayoutCover from "@/assets/room-layout.webp";
import extrudeBefore from "@/assets/extrude_before.png.asset.json";
import extrudeAfter from "@/assets/extrude_after.png.asset.json";
import joinAction from "@/assets/join_before.png.asset.json";
import joinAfter from "@/assets/join_after.png.asset.json";
import joinError from "@/assets/join_error.png.asset.json";
import interfaceStep1 from "@/assets/interface_step1_start_drawing.png.asset.json";
import interfaceStep2 from "@/assets/interface_step2_four_regions.png.asset.json";
import interfaceStep3Pan from "@/assets/interface_step3_pan.png.asset.json";
import interfaceStep4Zoom from "@/assets/interface_step4_zoom.png.asset.json";
import interfaceStep5ZoomExtents from "@/assets/interface_step5_zoom_extents.png.asset.json";
import interfaceStep6VisualReference from "@/assets/interface_step6_visual_reference.png.asset.json";
import lineStep1StartCommand from "@/assets/line_step1_start_command.png.asset.json";
import circleStep1StartCommand from "@/assets/circle_step1_start_command.png.asset.json";
import circleStep2ClickCentre from "@/assets/circle_step2_click_centre.png.asset.json";
import circleStep3TypeRadius from "@/assets/circle_step3_type_radius.png.asset.json";
import circleStep4ConfirmSize from "@/assets/circle_step4_confirm_size.png.asset.json";
import circleStep5VisualReference from "@/assets/circle_step5_visual_reference.png.asset.json";
import rectangleStep1StartCommand from "@/assets/rectangle_step1_start_command.png.asset.json";
import rectangleStep2PickFirstCorner from "@/assets/rectangle_step2_pick_first_corner.png.asset.json";
import rectangleStep3TypeSecondCorner from "@/assets/rectangle_step3_type_second_corner.png.asset.json";
import rectangleStep4VerifyPolyline from "@/assets/rectangle_step4_verify_polyline.png.asset.json";
import trimStep1CrossingLines from "@/assets/trim_step1_crossing_lines.png.asset.json";
import trimStep2StartTrimCommand from "@/assets/trim_step2_start_trim_command.png.asset.json";
import trimStep3ClickSegmentRemove from "@/assets/trim_step3_click_segment_remove.png.asset.json";
import trimStep4EndCommand from "@/assets/trim_step4_end_command.png.asset.json";
import trimStep5StandardMode from "@/assets/trim_step5_standard_mode.png.asset.json";
import trimStep6VisualReference from "@/assets/trim_step6_visual_reference.png.asset.json";
import movecopyStep1SelectObject from "@/assets/movecopy_step1_select_object.png.asset.json";
import movecopyStep2StartMove from "@/assets/movecopy_step2_start_move_command.png.asset.json";
import movecopyStep3PickBasePoint from "@/assets/movecopy_step3_pick_snapped_base_point.png.asset.json";
import movecopyStep4SpecifyDestination from "@/assets/movecopy_step4_specify_destination.png.asset.json";
import movecopyStep5DuplicateCopy from "@/assets/movecopy_step5_duplicate_copy.png.asset.json";
import movecopyStep6VisualReference from "@/assets/movecopy_step6_visual_reference.png.asset.json";
import osnapStep1ToggleOn from "@/assets/osnap_step1_toggle_osnap_on.png.asset.json";
import { SLICE } from "@/lib/lesson-slices";
import lineStep2PickStartPoint from "@/assets/line_step2_pick_start_point.png.asset.json";
import lineStep3RelativeCoordinate from "@/assets/line_step3_relative_coordinate.png.asset.json";
import lineStep4EndCommand from "@/assets/line_step4_end_command.png.asset.json";
import lineStep5SaveWork from "@/assets/line_step5_save_work.png.asset.json";
import type { Lesson, LessonQuizQ, RichLesson } from "./coach-data";
import type { LessonEs, ProjectEs, RichLessonEs, QuizEs } from "./coach-data.es";

const richRectangle: RichLesson = {
  commandName: "RECTANGLE",
  learningObjective:
    "By the end of this lesson you can run the RECTANGLE command and draw a precisely sized rectangle as a single closed polyline.",
  whatItIs:
    "RECTANGLE (alias REC, command RECTANG) creates a closed rectangular polyline by asking for two opposite corners. Because the result is one polyline, you can fillet, hatch and offset it in a single click.",
  whyWhen:
    "Use RECTANGLE whenever you need a clean four-sided closed shape — walls, plates, title-block frames, viewports — without stitching four LINE segments together.",
  whereToFind: {
    ribbon: "Home tab → Draw panel → Rectangle button.",
    menu: "Draw menu → Rectangle.",
    commandLine: "Type RECTANG (or REC) and press Enter.",
    alias: "REC (then Enter).",
  },
  vocab: [
    { term: "Polyline", definition: "A single object made of connected line and/or arc segments." },
    { term: "Closed shape", definition: "A shape whose end meets its start, with no gap. Required for HATCH, EXTRUDE, and area calculation." },
    { term: "First corner", definition: "Any one corner of the rectangle — usually the bottom-left in drafting." },
    { term: "Opposite corner", definition: "The diagonally opposite corner that defines width and height." },
    { term: "Dimensions option", definition: "An option inside RECTANG that lets you type a length and width instead of picking the second corner." },
  ],
  beforeYouStart: [
    "Start a fresh drawing from acad.dwt.",
    "Press F3 to make sure OSNAP is on — handy if you'll snap the first corner to existing geometry.",
    "Decide your rectangle's width and height. This lesson uses 200 × 100.",
  ],
  detailedSteps: [
    {
      title: "Start the RECTANGLE command",
      instruction: "Type REC, press Enter.",
      explanation:
        "The command line should now read 'RECTANG Specify first corner point or [Chamfer/Elevation/Fillet/Thickness/Width]:'.",
      screenshot: {
        imageUrl: rectangleStep1StartCommand.url,
      },
    },
    {
      title: "Pick the first corner",
      instruction: "Click anywhere in the drawing area to place the first corner.",
      explanation:
        "AutoCAD now prompts 'Specify other corner point or [Area/Dimensions/Rotation]:' and a preview rectangle follows the cursor.",
      screenshot: {
        imageUrl: rectangleStep2PickFirstCorner.url,
      },
    },
    {
      title: "Type the second corner relative to the first",
      instruction: "Type @200,100 and press Enter.",
      explanation:
        "@200,100 means 'go 200 units right and 100 units up from the first corner'. The rectangle finishes as a closed polyline in one command — no JOIN needed.",
      screenshot: {
        imageUrl: rectangleStep3TypeSecondCorner.url,
      },
    },
    {
      title: "Verify it is one closed polyline",
      instruction: "Hover over any edge — the entire rectangle should highlight together. Click it once to confirm.",
      explanation:
        "If only one edge highlights, you drew four separate LINE segments by mistake. RECTANGLE always produces a single polyline.",
      screenshot: {
        imageUrl: rectangleStep4VerifyPolyline.url,
      },
    },
  ],
  commonMistakes: [
    { mistake: "Forgetting the @ symbol and getting a rectangle in the wrong place.", fix: "Always type @ before relative offsets, e.g. @200,100." },
    { mistake: "Using LINE four times instead of REC.", fix: "Use REC so the result is a single closed polyline — much easier to fillet, hatch and offset." },
    { mistake: "Picking corners with the mouse instead of typing dimensions.", fix: "Inside REC, type D, press Enter, then type length and width for exact sizing." },
  ],
  troubleshooting: [
    { problem: "Edges are bevelled instead of square.", cause: "Chamfer option was set in a previous RECTANG and persisted.", fix: "Restart REC, type C, Enter, set both chamfer distances to 0, then continue." },
    { problem: "Corners are rounded.", cause: "Fillet option was set previously.", fix: "Restart REC, type F, Enter, set fillet radius to 0." },
    { problem: "Edges are unexpectedly thick.", cause: "Width option holds a non-zero value.", fix: "Restart REC, type W, Enter, set width back to 0." },
  ],
  practiceExercise: {
    title: "Title-block frame",
    steps: [
      "Draw a 400 × 250 rectangle as the outer sheet boundary.",
      "Run REC again. Snap the first corner to the bottom-left endpoint of the outer rectangle (OSNAP → Endpoint).",
      "Type @400,40 and Enter to create a 400 × 40 title bar at the bottom.",
    ],
    success: "Two clean closed polylines: an outer sheet and a title bar stacked at the bottom-left, perfectly aligned.",
  },
  proTips: [
    "Inside REC, type D for Dimensions to enter length and width as separate prompts.",
    "Inside REC, type R for Rotation to draw the rectangle at any angle without rotating afterwards.",
    "EXPLODE a rectangle to break it back into four LINE segments only when you genuinely need to edit one side independently.",
  ],
  relatedCommands: [
    { name: "POLYGON", alias: "POL", what: "Draw a regular polygon (5, 6, 8 sides…) by centre and radius." },
    { name: "PLINE", alias: "PL", what: "Draw an arbitrary connected polyline." },
    { name: "OFFSET", alias: "O", what: "Make a parallel copy of the rectangle inside or outside." },
  ],
};

const richTrim: RichLesson = {
  commandName: "TRIM",
  learningObjective:
    "By the end of this lesson you can run the TRIM command and cleanly remove overshoots between intersecting objects.",
  whatItIs:
    "TRIM shortens an object so it ends precisely at a cutting edge — another object that crosses it. Anything you click between (or beyond, depending on mode) cutting edges is removed.",
  whyWhen:
    "Use TRIM whenever lines, arcs or circles run past where they should — a typical case is cleaning a tic-tac-toe grid down to a plus sign, or cutting a doorway out of a wall.",
  whereToFind: {
    ribbon: "Home tab → Modify panel → Trim button.",
    menu: "Modify menu → Trim.",
    commandLine: "Type TRIM and press Enter.",
    alias: "TR (then Enter).",
  },
  vocab: [
    { term: "Cutting edge", definition: "An object that defines where the trim happens. Any other object that crosses the segment you want to remove qualifies." },
    { term: "Object to trim", definition: "The portion of geometry you click to remove. It must lie between cutting edges (Standard mode) or anywhere along the line (Quick mode)." },
    { term: "Quick mode", definition: "The default in modern AutoCAD: every visible object acts as a cutting edge; you just click what you want gone." },
    { term: "Standard mode", definition: "Classic behaviour: you first pick cutting edges, press Enter, then click segments to trim." },
    { term: "EXTEND", definition: "The reverse of TRIM — lengthens an object to meet another." },
  ],
  beforeYouStart: [
    "Open a fresh drawing and draw two LINEs that clearly cross each other.",
    "Make sure OSNAP is on (F3) so future picks behave well.",
    "Note which TRIM mode you're in. Default in AutoCAD 2024+ is Quick.",
  ],
  detailedSteps: [
    {
      title: "Set up two crossing lines",
      instruction:
        "Type LINE, Enter. Draw a horizontal line. Press Enter to finish. Run LINE again and draw a vertical line that crosses the first.",
      explanation:
        "TRIM needs two objects that intersect. With nothing to cut against, the command does nothing.",
      screenshot: {
        imageUrl: trimStep1CrossingLines.url,
      },
    },
    {
      title: "Start the TRIM command",
      instruction: "Type TR, press Enter.",
      explanation:
        "In Quick mode the command line reads 'Select object to trim or shift-select to extend or [cuTting edges/Crossing/mOde/…]'. Every visible object is already acting as a cutting edge.",
      screenshot: {
        imageUrl: trimStep2StartTrimCommand.url,
      },
    },
    {
      title: "Click the segment(s) you want to remove",
      instruction: "Click the part of the horizontal line that sticks out past the vertical line. Repeat on the other side.",
      explanation:
        "Each click removes the segment between the nearest cutting edges. The remaining geometry stays.",
      screenshot: {
        imageUrl: trimStep3ClickSegmentRemove.url,
      },
    },
    {
      title: "End the command",
      instruction: "Press Enter or Esc.",
      explanation:
        "TRIM stays active so you can keep clicking. Press Enter (or Esc) to finish.",
      screenshot: {
        imageUrl: trimStep4EndCommand.url,
      },
    },
    {
      title: "Switch to Standard mode if needed",
      instruction:
        "Inside TRIM, type O (for mOde), Enter, then S (Standard), Enter.",
      explanation:
        "Standard mode is the legacy flow: pick cutting edges first, press Enter, then click segments. Useful when you have many overlapping objects and want explicit control.",
      screenshot: {
        imageUrl: trimStep5StandardMode.url,
      },
    },
  ],
  visualReference: {
    imageUrl: trimStep6VisualReference.url,
  },
  commonMistakes: [
    { mistake: "In Standard mode, pressing Enter only once and getting no result.", fix: "Press Enter TWICE — the second Enter selects every visible object as a cutting edge." },
    { mistake: "Clicking a segment that has no cutting edge crossing it.", fix: "Make sure another object actually crosses the segment, or use EXTEND if you wanted to lengthen instead." },
    { mistake: "Trimming the wrong side.", fix: "Press Ctrl + Z to undo just the last trim without leaving the command, then click the correct piece." },
  ],
  troubleshooting: [
    { problem: "Nothing happens when I click.", cause: "Your cursor is not on a trimmable segment, or there is no cutting edge.", fix: "Hover until the segment previews grey, or add an intersecting object first." },
    { problem: "TRIM removed too much / a whole line vanished.", cause: "There were no cutting edges between the start and end of the line.", fix: "Press Ctrl + Z inside the command to undo, then draw the cutting object first." },
    { problem: "I am in the wrong mode and want classic behaviour.", cause: "AutoCAD remembers the last mode used.", fix: "Inside TRIM type O, Enter, S, Enter to switch to Standard." },
  ],
  practiceExercise: {
    title: "Tic-tac-toe → Plus sign",
    steps: [
      "Draw four LINEs that form a # (tic-tac-toe) shape.",
      "Run TRIM (TR, Enter).",
      "Click each of the eight overshoot segments around the central square.",
      "Press Enter to finish.",
    ],
    success: "Only the central plus sign remains — every overshoot is gone, no gaps, no stray lines.",
  },
  proTips: [
    "Hold Shift while clicking inside TRIM to EXTEND instead of trim — one command, two behaviours.",
    "Use the Fence option (type F inside TRIM) to draw a line that trims every object it crosses in one drag.",
    "Use the Crossing option (type C) to box-select many segments to trim at once.",
  ],
  relatedCommands: [
    { name: "EXTEND", alias: "EX", what: "Lengthen an object to meet another — the inverse of TRIM." },
    { name: "ERASE", alias: "E", what: "Delete an entire object outright." },
    { name: "BREAK", alias: "BR", what: "Split an object at one or two specified points." },
  ],
};

const emptyShot = { imageUrl: undefined as string | undefined };

const richMoveCopy: RichLesson = {
  commandName: "MOVE + COPY",
  learningObjective:
    "By the end of this lesson you can reposition and duplicate any object precisely using a snapped base point and a typed displacement.",
  whatItIs:
    "MOVE relocates one or more selected objects from a base point to a destination point. COPY does the same thing but leaves the original in place and can repeat multiple copies in one command.",
  whyWhen:
    "Use MOVE whenever geometry is in the wrong place. Use COPY whenever you need an identical duplicate — a second window, a row of bolts, a duplicated detail.",
  whereToFind: {
    ribbon: "Home tab → Modify panel → Move / Copy buttons.",
    menu: "Modify menu → Move, Modify menu → Copy.",
    commandLine: "Type MOVE or COPY and press Enter.",
    alias: "M for MOVE, CO for COPY.",
  },
  vocab: [
    { term: "Base point", definition: "The grab handle of the move/copy — the point you pick up the object by." },
    { term: "Second point / displacement", definition: "Where the base point lands after the move." },
    { term: "Selection set", definition: "The collection of objects you have currently selected." },
  ],
  beforeYouStart: [
    "Have at least one drawn object on screen.",
    "Turn OSNAP on (F3) so the base point lands on a real endpoint or corner.",
    "Press Esc twice to clear any stale selection before starting.",
  ],
  detailedSteps: [
    {
      title: "Start the MOVE command",
      instruction: "Type M and press Enter.",
      explanation: "The command line now reads 'Specify base point or [Displacement]:'. AutoCAD is waiting for the grab handle.",
      screenshot: {
        imageUrl: movecopyStep2StartMove.url,
      },
    },
    {
      title: "Select the object you want to move",
      instruction: "Click the object once so it shows blue grips.",
      explanation: "Picking first means MOVE will use the current selection set instead of asking for one.",
      screenshot: {
        imageUrl: movecopyStep1SelectObject.url,
      },
    },
    {
      title: "Pick a snapped base point",
      instruction: "Hover over a corner or endpoint until the green snap marker appears, then click.",
      explanation: "Snapping to real geometry gives you a precise, repeatable offset — not an eyeballed shift.",
      screenshot: {
        imageUrl: movecopyStep3PickBasePoint.url,
      },
    },
    {
      title: "Specify the destination",
      instruction: "Click the new location, or type a relative coordinate like @100,0 and press Enter.",
      explanation: "Typed coordinates move by an exact distance; clicked points let you snap onto existing geometry.",
      screenshot: {
        imageUrl: movecopyStep4SpecifyDestination.url,
      },
    },
    {
      title: "Duplicate instead with COPY",
      instruction: "Press Esc, select the object again, type CO, Enter. Repeat steps 3 and 4 — but COPY keeps prompting for more destinations until you press Enter.",
      explanation: "COPY mirrors the MOVE workflow but is non-destructive and can place multiple copies in one command.",
      screenshot: {
        imageUrl: movecopyStep5DuplicateCopy.url,
      },
    },
  ],
  visualReference: {
    imageUrl: movecopyStep6VisualReference.url,
  },
  commonMistakes: [
    { mistake: "Picking a random empty point as the base point.", fix: "Always snap to a corner, endpoint, midpoint or centre so the move is precise." },
    { mistake: "Using MOVE when you wanted to keep the original.", fix: "Press Ctrl + Z and rerun with COPY (CO) instead." },
    { mistake: "Pressing Enter inside COPY too early.", fix: "Inside COPY, Enter ends the command — keep clicking destinations to place more copies first." },
  ],
  troubleshooting: [
    { problem: "AutoCAD asks 'Select objects' even though I already picked one.", cause: "The selection was lost when you started the command.", fix: "Click the object, THEN type M. Or pick it again at the prompt." },
    { problem: "The object jumped to a strange location.", cause: "Dynamic input interpreted a click as an absolute coordinate.", fix: "Type @x,y for a relative displacement, or snap to a known point." },
  ],
  practiceExercise: {
    title: "Five circles in a row, 100 units apart",
    steps: [
      "Draw one circle of radius 20.",
      "Type CO, Enter. Select the circle. Press Enter.",
      "Pick its centre as the base point.",
      "Type @100,0 Enter, @200,0 Enter, @300,0 Enter, @400,0 Enter.",
      "Press Enter to end COPY.",
    ],
    success: "Five identical circles stand in a perfectly spaced horizontal row.",
  },
  proTips: [
    "Inside COPY, type A (Array) to drop copies at a fixed spacing automatically.",
    "Hold Ctrl when dragging blue grips for a quick visual move without typing.",
    "Use 0,0 as a base point and a real coordinate as the destination to position objects absolutely.",
  ],
  relatedCommands: [
    { name: "STRETCH", alias: "S", what: "Move part of an object while keeping it connected to the rest." },
    { name: "ROTATE", alias: "RO", what: "Rotate selected objects around a base point." },
    { name: "MIRROR", alias: "MI", what: "Reflect a copy across a line." },
  ],
};

const richOsnap: RichLesson = {
  commandName: "OSNAP",
  learningObjective:
    "By the end of this lesson you can enable Object Snap, choose the right snap modes, and consistently land your cursor on exact geometry.",
  whatItIs:
    "OSNAP (Object Snap) makes the cursor jump to meaningful points on existing geometry — endpoints, midpoints, centres, intersections — instead of an eyeballed pixel.",
  whyWhen:
    "Every drawing needs geometry that truly connects. Without OSNAP, endpoints land a fraction off and TRIM, JOIN, HATCH and EXTRUDE all break later.",
  whereToFind: {
    ribbon: "Status bar → Object Snap icon (looks like a small square with a dot).",
    menu: "Right-click the Object Snap icon → Object Snap Settings.",
    commandLine: "Type OSNAP and press Enter to open the settings dialog.",
    alias: "F3 toggles OSNAP on/off.",
  },
  vocab: [
    { term: "Endpoint", definition: "Either tip of a line, arc or polyline segment." },
    { term: "Midpoint", definition: "The exact middle of a segment." },
    { term: "Center", definition: "The middle of a circle, arc or ellipse." },
    { term: "Intersection", definition: "The point where two objects cross." },
    { term: "Marker", definition: "The coloured glyph that appears under the cursor when a snap is found." },
  ],
  beforeYouStart: [
    "Have a few intersecting lines and circles already drawn.",
    "Press F3 once and watch the status bar icon — it should highlight blue when OSNAP is on.",
    "Press F12 so dynamic input shows the snap tooltip next to the crosshair.",
  ],
  detailedSteps: [
    {
      title: "Toggle OSNAP on",
      instruction: "Press F3. The status-bar Object Snap icon highlights blue.",
      explanation: "F3 is the master switch. Without it, no snap modes fire.",
      screenshot: {
        imageUrl: osnapStep1ToggleOn.url,
      },
    },
    {
      title: "Open snap settings",
      instruction: "Right-click the Object Snap icon on the status bar and choose 'Object Snap Settings…'.",
      explanation: "The dialog lists every available snap mode with a checkbox.",
      screenshot: emptyShot,
    },
    {
      title: "Enable the essentials",
      instruction: "Tick Endpoint, Midpoint, Center and Intersection. Click OK.",
      explanation: "These four cover 90 % of all snaps and rarely conflict with one another.",
      screenshot: emptyShot,
    },
    {
      title: "Hover and watch the marker",
      instruction: "Start any command (e.g. LINE), then hover near an existing endpoint. A coloured square appears.",
      explanation: "Each snap mode shows a different marker shape — square for endpoint, triangle for midpoint, circle for centre.",
      screenshot: emptyShot,
    },
    {
      title: "Click to commit the snap",
      instruction: "Click while the marker is visible. The point lands exactly on that geometry.",
      explanation: "If you click without a marker, you commit the cursor pixel — not the snapped point.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "Drawing without F3 on and wondering why JOIN fails.", fix: "Always check the status-bar Object Snap icon before you start." },
    { mistake: "Enabling every snap mode at once.", fix: "Too many modes fight each other. Keep four: Endpoint, Midpoint, Center, Intersection." },
    { mistake: "Clicking before the marker appears.", fix: "Wait for the coloured marker. If it's missing, you didn't snap." },
  ],
  troubleshooting: [
    { problem: "No markers show up.", cause: "OSNAP is off, or no snap modes are checked.", fix: "Press F3, then right-click the icon and tick at least Endpoint and Midpoint." },
    { problem: "Marker shows for the wrong point.", cause: "Multiple snap modes overlap on dense geometry.", fix: "Tap Tab to cycle through nearby snap candidates." },
  ],
  practiceExercise: {
    title: "Snapped triangle on three circles",
    steps: [
      "Draw three circles at random positions.",
      "Press F3 to confirm OSNAP is on.",
      "Run LINE and snap the start point to the first circle's centre.",
      "Snap the next two points to the other two centres.",
      "Type C, Enter to close the triangle.",
    ],
    success: "A triangle whose three vertices land exactly on the three circle centres — no offsets, no gaps.",
  },
  proTips: [
    "Hold Shift + right-click during any command to pop up a one-shot snap menu.",
    "Press Tab while hovering near overlapping geometry to cycle through snap candidates.",
    "Turn Polar tracking (F10) on alongside OSNAP for accurate angled snapping.",
  ],
  relatedCommands: [
    { name: "OSNAP", what: "Open the snap-settings dialog directly." },
    { name: "OTRACK", what: "Object snap tracking — extend snap alignments across the screen." },
    { name: "ORTHO", alias: "F8", what: "Lock the cursor to horizontal or vertical." },
  ],
};

const richLayers: RichLesson = {
  commandName: "LAYERS",
  learningObjective:
    "By the end of this lesson you can create named layers, set their colour, and assign objects to them so your drawing is organised and controllable.",
  whatItIs:
    "A layer is a named container for geometry. Each layer has a colour, linetype, lineweight and visibility state. Every object in AutoCAD belongs to exactly one layer.",
  whyWhen:
    "Layers let you turn whole categories of geometry on/off, change their colour globally, or lock them so they can't be edited. Without layers, complex drawings become unworkable.",
  whereToFind: {
    ribbon: "Home tab → Layers panel → Layer Properties button.",
    menu: "Format menu → Layer.",
    commandLine: "Type LAYER and press Enter.",
    alias: "LA (then Enter).",
  },
  vocab: [
    { term: "Layer", definition: "A named group that controls colour, linetype and visibility for the objects on it." },
    { term: "Current layer", definition: "The layer that any newly drawn object lands on." },
    { term: "Freeze", definition: "Hide and skip a layer entirely — faster than turning it off." },
    { term: "Lock", definition: "Make a layer visible but uneditable." },
    { term: "Layer 0", definition: "The default starter layer. Reserve it for blocks, not for normal geometry." },
  ],
  beforeYouStart: [
    "Open a drawing with at least a few objects.",
    "Decide which categories of geometry you have — walls, doors, dimensions, text…",
    "Pick a colour for each category before you start so it is consistent.",
  ],
  detailedSteps: [
    {
      title: "Open Layer Properties Manager",
      instruction: "Type LA and press Enter.",
      explanation: "A docked panel opens, listing every layer in the drawing.",
      screenshot: emptyShot,
    },
    {
      title: "Create a new layer",
      instruction: "Click the 'New Layer' icon (small yellow star). Type a name like Walls and press Enter.",
      explanation: "The new layer inherits default properties — change colour and linetype next.",
      screenshot: emptyShot,
    },
    {
      title: "Set a colour",
      instruction: "Click the colour swatch next to Walls. Pick white. Click OK.",
      explanation: "Colour is how you visually separate layers on screen and on plots.",
      screenshot: emptyShot,
    },
    {
      title: "Repeat for more layers",
      instruction: "Create Doors (cyan) and Dims (red) the same way.",
      explanation: "A handful of well-named layers beats dozens of vague ones.",
      screenshot: emptyShot,
    },
    {
      title: "Assign an object to a layer",
      instruction: "Close the panel. Click a wall object. In the Layer dropdown on the Home tab, pick Walls.",
      explanation: "The object now adopts that layer's colour, linetype and visibility settings.",
      screenshot: emptyShot,
    },
    {
      title: "Set the current layer",
      instruction: "With nothing selected, pick Walls from the Layer dropdown. New geometry will land on Walls.",
      explanation: "Always set the current layer BEFORE drawing — fixing it afterwards is tedious.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "Drawing everything on Layer 0.", fix: "Set a meaningful current layer first, or move objects to one afterwards." },
    { mistake: "Naming layers Layer1, Layer2…", fix: "Use category names — Walls, Doors, Hatching, Text — your future self will thank you." },
    { mistake: "Using bylayer colour overrides on objects.", fix: "Leave object colour as ByLayer so changing the layer colour updates everything together." },
  ],
  troubleshooting: [
    { problem: "I can see a layer but can't edit it.", cause: "The layer is locked.", fix: "Click the padlock icon next to the layer in Layer Properties." },
    { problem: "I assigned a layer but the colour didn't change.", cause: "The object's colour was overridden directly, not set to ByLayer.", fix: "Select the object, open Properties (Ctrl + 1), set Colour = ByLayer." },
  ],
  practiceExercise: {
    title: "Three-layer cleanup",
    steps: [
      "Open a drawing or draw three different categories of objects on Layer 0.",
      "Create Walls (white), Doors (cyan), Dims (red).",
      "Select each object and assign it to the correct layer.",
      "Turn Doors off — only walls and dims should remain visible.",
    ],
    success: "Every object lives on a named layer, and toggling a layer hides or shows just that category.",
  },
  proTips: [
    "Type LAYISO and pick an object to instantly isolate just that layer.",
    "Use LAYMCH to match one object's layer to another's by clicking.",
    "Lock background layers (e.g. an xref) so they're visible but can't be accidentally moved.",
  ],
  relatedCommands: [
    { name: "LAYISO", what: "Isolate the layer of the picked object — hides all others." },
    { name: "LAYMCH", what: "Move objects to the layer of another picked object." },
    { name: "LAYOFF", what: "Turn off the layer of the picked object." },
  ],
};

const richDimText: RichLesson = {
  commandName: "DIM + TEXT",
  learningObjective:
    "By the end of this lesson you can dimension a measured line and add a readable text label to a drawing.",
  whatItIs:
    "DIM creates dimension objects that automatically display the measured distance between two points. TEXT places a single line of plain text at a chosen height and location.",
  whyWhen:
    "Geometry alone is not a drawing — manufacturers, builders and reviewers need numbers and labels. DIM and TEXT turn a sketch into a communicable document.",
  whereToFind: {
    ribbon: "Annotate tab → Dimensions panel → Dimension button; Annotation panel → Text button.",
    menu: "Dimension menu → Dimension; Draw menu → Text → Single Line.",
    commandLine: "Type DIM or TEXT and press Enter.",
    alias: "DIM for dimension, TEXT for single-line text.",
  },
  vocab: [
    { term: "Dimension style", definition: "A saved bundle of arrow size, text height and units used by DIM." },
    { term: "Extension line", definition: "The two short lines that connect the geometry to the dimension line." },
    { term: "Text height", definition: "How tall the text characters are in drawing units." },
    { term: "Annotation scale", definition: "A multiplier that keeps annotation readable at different plot scales." },
  ],
  beforeYouStart: [
    "Open a drawing with at least one line or rectangle to dimension.",
    "Confirm OSNAP is on so dimension picks land on real endpoints.",
    "Create or set a layer named Dims for dimension objects.",
  ],
  detailedSteps: [
    {
      title: "Start the DIM command",
      instruction: "Type DIM and press Enter.",
      explanation: "DIM is the smart dimension — it auto-detects whether you're dimensioning a length, angle or radius.",
      screenshot: emptyShot,
    },
    {
      title: "Pick the first endpoint",
      instruction: "Snap to one endpoint of the line you want to measure and click.",
      explanation: "OSNAP makes sure the dimension hooks onto the exact corner — not a pixel near it.",
      screenshot: emptyShot,
    },
    {
      title: "Pick the second endpoint",
      instruction: "Snap to the other endpoint of the line and click.",
      explanation: "AutoCAD now previews the dimension following your cursor.",
      screenshot: emptyShot,
    },
    {
      title: "Place the dimension line",
      instruction: "Move the cursor away from the geometry and click to set the dimension line position.",
      explanation: "Distance from the geometry controls how readable the dimension is. Keep it consistent across the drawing.",
      screenshot: emptyShot,
    },
    {
      title: "Add a single-line text label",
      instruction: "Type TEXT, Enter. Click a location. Type 10 and Enter for text height. Type your label and Enter twice.",
      explanation: "Height is in drawing units — 10 mm on a 1:1 layout is roughly suitable for an A3 sheet.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "Setting text height too small.", fix: "Tiny text vanishes when plotted. Start at height 5–10 and adjust to suit the plot scale." },
    { mistake: "Dimensioning eyeballed picks instead of snapped endpoints.", fix: "Always turn OSNAP on so the dimension reads the true geometry length." },
    { mistake: "Putting dimensions on the same layer as geometry.", fix: "Use a Dims layer so you can hide or freeze all dimensions in one click." },
  ],
  troubleshooting: [
    { problem: "DIM shows the wrong number.", cause: "You snapped to a point that wasn't actually the endpoint.", fix: "Undo, turn on Endpoint snap, repick." },
    { problem: "Text appears huge or invisible.", cause: "Wrong text height for the drawing scale.", fix: "Select the text, open Properties (Ctrl + 1) and adjust Height." },
  ],
  practiceExercise: {
    title: "Dimension a 100×200 rectangle",
    steps: [
      "Draw a 100×200 rectangle with REC.",
      "Run DIM and dimension all four sides.",
      "Run TEXT, height 10, label it 'Plate A'.",
    ],
    success: "Every side of the rectangle has a dimension, and a clear text label sits next to it.",
  },
  proTips: [
    "Type D to open Dimension Style Manager and tune arrow size, text height and units once for the whole drawing.",
    "Use MTEXT for multi-line paragraphs instead of TEXT.",
    "Set annotation scale on the status bar so dimensions auto-scale across viewports.",
  ],
  relatedCommands: [
    { name: "MTEXT", alias: "T", what: "Multi-line paragraph text with formatting." },
    { name: "DIMSTYLE", alias: "D", what: "Open Dimension Style Manager." },
    { name: "DIMRADIUS", what: "Dimension a circle or arc by radius." },
  ],
};

const richHatch: RichLesson = {
  commandName: "HATCH",
  learningObjective:
    "By the end of this lesson you can fill an enclosed region with a pattern and adjust its angle and scale.",
  whatItIs:
    "HATCH fills a closed boundary with a repeating pattern — used for materials (concrete, brick), section views and visual emphasis.",
  whyWhen:
    "Hatching communicates what something is made of or shows that it has been cut through. Indispensable in architectural and mechanical drawings.",
  whereToFind: {
    ribbon: "Home tab → Draw panel → Hatch button.",
    menu: "Draw menu → Hatch.",
    commandLine: "Type HATCH and press Enter.",
    alias: "H (then Enter).",
  },
  vocab: [
    { term: "Pattern", definition: "The repeating motif used to fill the region — e.g. ANSI31 diagonal lines." },
    { term: "Boundary", definition: "The closed loop that defines what to fill." },
    { term: "Scale", definition: "How big the pattern motif is in drawing units." },
    { term: "Angle", definition: "How the pattern is rotated from horizontal." },
    { term: "Associative hatch", definition: "A hatch that updates automatically when its boundary changes." },
  ],
  beforeYouStart: [
    "Draw a fully closed shape — every endpoint must touch.",
    "Turn OSNAP on so any joining lines actually meet.",
    "Set a sensible current layer (e.g. Hatch).",
  ],
  detailedSteps: [
    {
      title: "Start the HATCH command",
      instruction: "Type H and press Enter.",
      explanation: "The Hatch Creation tab appears in the ribbon with patterns, scale and angle controls.",
      screenshot: emptyShot,
    },
    {
      title: "Pick a pattern",
      instruction: "On the ribbon, choose a pattern such as ANSI31 (diagonal lines).",
      explanation: "ANSI31 is the conventional pattern for general 'material cut'.",
      screenshot: emptyShot,
    },
    {
      title: "Set scale and angle",
      instruction: "Set Scale to about 1 and Angle to 0 for the first try.",
      explanation: "If the result looks like a solid block or like nothing changed, the scale is wrong — adjust by an order of magnitude.",
      screenshot: emptyShot,
    },
    {
      title: "Click inside the closed region",
      instruction: "Move the cursor inside the closed boundary. A preview hatch appears. Click to commit.",
      explanation: "AutoCAD detects the boundary around your pick point — it doesn't need you to select edges.",
      screenshot: emptyShot,
    },
    {
      title: "Finish the command",
      instruction: "Press Enter to apply the hatch and end the command.",
      explanation: "The hatch is now a single object you can select, move and adjust later.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "HATCH says 'Valid boundary not found'.", fix: "Zoom in and close any gaps in the outline — every endpoint must meet exactly." },
    { mistake: "Pattern looks like a solid block.", fix: "Scale is too small. Increase it by a factor of 10 and retry." },
    { mistake: "Pattern looks blank.", fix: "Scale is too large. Decrease it by a factor of 10." },
  ],
  troubleshooting: [
    { problem: "Boundary not detected.", cause: "An apparent corner has a tiny gap.", fix: "Use OSNAP to redraw the edge, or close the loop with PEDIT (Join)." },
    { problem: "Hatch overflows the region.", cause: "Two boundaries overlap.", fix: "Trim or close each region separately, then re-hatch." },
  ],
  practiceExercise: {
    title: "Hatch a rectangle with ANSI31 at 45°",
    steps: [
      "Draw a 200×100 rectangle with REC.",
      "Type H, Enter.",
      "Pick ANSI31, set Angle 45, Scale 1.",
      "Click inside the rectangle and press Enter.",
    ],
    success: "The rectangle is filled with diagonal lines rotated 45° from horizontal.",
  },
  proTips: [
    "Use SOLID pattern for full-fill regions.",
    "Type HATCHEDIT (or double-click a hatch) to edit pattern, scale or angle later.",
    "Keep hatches on their own Hatch layer so you can freeze them when plotting clean line drawings.",
  ],
  relatedCommands: [
    { name: "HATCHEDIT", what: "Edit an existing hatch's pattern, scale or angle." },
    { name: "BOUNDARY", alias: "BO", what: "Create a closed polyline from a hatchable region." },
    { name: "GRADIENT", what: "Fill a region with a smooth colour gradient instead of a pattern." },
  ],
};

const richBlocks: RichLesson = {
  commandName: "BLOCKS",
  learningObjective:
    "By the end of this lesson you can group geometry into a reusable BLOCK and insert it multiple times in a drawing.",
  whatItIs:
    "A block is a named collection of objects that behaves as a single entity. Insert it once, insert it a hundred times — every copy stays linked so an edit propagates everywhere.",
  whyWhen:
    "Use blocks for anything that repeats: doors, windows, furniture, fasteners, title-block stamps. They make drawings smaller, faster and easier to update.",
  whereToFind: {
    ribbon: "Home tab → Block panel → Create / Insert buttons.",
    menu: "Draw menu → Block → Make / Insert.",
    commandLine: "Type BLOCK or INSERT and press Enter.",
    alias: "B for BLOCK, I for INSERT.",
  },
  vocab: [
    { term: "Block definition", definition: "The recipe stored in the drawing — the geometry plus a name and base point." },
    { term: "Block reference", definition: "An instance of the block inserted into the drawing." },
    { term: "Base point", definition: "The insertion handle of the block — where it lands when you insert." },
    { term: "Attribute", definition: "Editable text fields inside a block (e.g. door number)." },
  ],
  beforeYouStart: [
    "Draw the geometry you want to turn into a block on Layer 0 so it inherits the host layer's colour.",
    "Decide on a logical base point — usually a corner or insertion centre.",
    "Plan a descriptive name (e.g. CHAIR-01) — block names are awkward to change later.",
  ],
  detailedSteps: [
    {
      title: "Select the objects to group",
      instruction: "Window-select the geometry you want to combine into a single block.",
      explanation: "Selecting first means the BLOCK command can grab the set automatically.",
      screenshot: emptyShot,
    },
    {
      title: "Start the BLOCK command",
      instruction: "Type B and press Enter.",
      explanation: "The Block Definition dialog opens.",
      screenshot: emptyShot,
    },
    {
      title: "Name the block",
      instruction: "Type a clear, unique name like CHAIR-01.",
      explanation: "Use prefixes (DOOR-, CHAIR-, WIN-) so blocks group together in the dropdown.",
      screenshot: emptyShot,
    },
    {
      title: "Set the base point",
      instruction: "Click 'Pick point', then snap to a logical corner of the geometry.",
      explanation: "The base point IS the insertion handle. Pick somewhere you'll naturally want to align.",
      screenshot: emptyShot,
    },
    {
      title: "Confirm and convert",
      instruction: "Tick 'Convert to block' and click OK.",
      explanation: "The original geometry is replaced by a single block reference — selecting any part now selects the whole block.",
      screenshot: emptyShot,
    },
    {
      title: "Insert the block elsewhere",
      instruction: "Type I and Enter. Pick CHAIR-01 from the gallery. Click to place. Repeat for more copies.",
      explanation: "Each insertion is a reference, not a duplicate of the geometry — editing the block updates every copy.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "Forgetting to pick a base point — the block inserts at 0,0.", fix: "Always click 'Pick point' and snap to a corner before pressing OK." },
    { mistake: "Drawing the source geometry on a coloured layer.", fix: "Draw on Layer 0 so the block adopts the colour of whatever layer it's inserted on." },
    { mistake: "Exploding a block to edit one copy.", fix: "Use BEDIT (or double-click the block) to edit the definition once — every reference updates." },
  ],
  troubleshooting: [
    { problem: "Block inserts off-centre.", cause: "Wrong base point at creation time.", fix: "Redefine the block (BEDIT) and reset the base point with BASE." },
    { problem: "Edited the geometry but other copies didn't change.", cause: "You edited an exploded copy, not the block definition.", fix: "Use BEDIT on the original block to update every reference." },
  ],
  practiceExercise: {
    title: "Chair block around a table",
    steps: [
      "Draw a simple chair outline.",
      "Run BLOCK (B), name it CHAIR-01, pick its centre as base point.",
      "Draw a square table.",
      "INSERT (I) the chair four times — one on each side of the table.",
    ],
    success: "Four identical chairs sit symmetrically around the table, each one a reference to the same definition.",
  },
  proTips: [
    "Double-click a block to open the Block Editor and change it once for all copies.",
    "Use WBLOCK to export a block to its own .dwg file for reuse across drawings.",
    "Add ATTRIBUTES (ATT) for editable text — perfect for door numbers and titleblock fields.",
  ],
  relatedCommands: [
    { name: "INSERT", alias: "I", what: "Place a block reference into the drawing." },
    { name: "BEDIT", alias: "BE", what: "Edit a block definition in the Block Editor." },
    { name: "WBLOCK", alias: "W", what: "Save a block out as a standalone .dwg." },
  ],
};

const richJoin: RichLesson = {
  commandName: "JOIN",
  learningObjective:
    "By the end of this lesson you can merge connected line segments into a single polyline using the JOIN command.",
  whatItIs:
    "JOIN combines two or more collinear or end-touching objects into a single object — usually a polyline. It is the inverse of EXPLODE.",
  whyWhen:
    "Many commands (HATCH, OFFSET, EXTRUDE) need a single closed object, not a collection of line segments. JOIN gives you that single object.",
  whereToFind: {
    ribbon: "Home tab → Modify panel → Join (in the expanded panel).",
    menu: "Modify menu → Join.",
    commandLine: "Type JOIN and press Enter.",
    alias: "J (then Enter).",
  },
  vocab: [
    { term: "Polyline", definition: "A connected sequence of line or arc segments that behave as one object." },
    { term: "Source object", definition: "The first object picked at the prompt — others are joined to it." },
    { term: "Collinear", definition: "Lying on the same straight line." },
  ],
  beforeYouStart: [
    "Draw or have several line segments whose endpoints actually touch.",
    "Turn OSNAP on (F3) so endpoints meet exactly — JOIN needs precise contact.",
    "Press Esc twice to clear any stale selection.",
  ],
  detailedSteps: [
    {
      title: "Start the JOIN command",
      instruction: "Type J and press Enter.",
      explanation: "The command line reads 'Select source object or multiple objects to join at once:'.",
      screenshot: emptyShot,
    },
    {
      title: "Select the first segment",
      instruction: "Click the first segment you want to join.",
      explanation: "This becomes the source — other segments will merge into it.",
      screenshot: emptyShot,
    },
    {
      title: "Select the remaining segments",
      instruction: "Click each connected segment in turn, then press Enter.",
      explanation: "AutoCAD will report '3 objects converted to 1 polyline' (or similar) on success.",
      screenshot: emptyShot,
    },
    {
      title: "Verify the result",
      instruction: "Click any segment of the merged shape — the whole polyline highlights.",
      explanation: "If only one segment highlights, JOIN failed silently — endpoints probably weren't touching.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "JOIN reports '0 segments joined'.", fix: "Endpoints don't touch exactly. Turn on OSNAP and re-snap the corners first." },
    { mistake: "Joining lines that don't share a single shape.", fix: "JOIN needs end-to-end contact. Use BLOCK to group disconnected geometry instead." },
    { mistake: "Trying to JOIN a hatch or block.", fix: "JOIN only works on linework — explode complex objects first if appropriate." },
  ],
  troubleshooting: [
    { problem: "Endpoints look connected but JOIN fails.", cause: "There's a sub-pixel gap.", fix: "Snap each endpoint with OSNAP, or use PEDIT → Join with a tiny fuzz distance." },
    { problem: "Result is still many objects.", cause: "Some segments weren't selected.", fix: "Window-select all segments at once and rerun JOIN." },
  ],
  practiceExercise: {
    title: "Four lines → one polyline",
    steps: [
      "Draw four LINE segments forming a closed square (snap each endpoint).",
      "Type J, Enter.",
      "Select all four lines, press Enter.",
      "Click any edge — the whole square should highlight as one object.",
    ],
    success: "Four separate lines become one closed polyline you can HATCH, OFFSET or EXTRUDE.",
  },
  proTips: [
    "JOIN can merge collinear lines into one longer line, even with a gap.",
    "Use PEDIT → Join with a fuzz distance for messy imports where endpoints are nearly touching.",
    "Run OVERKILL to delete duplicate overlapping segments before JOIN.",
  ],
  relatedCommands: [
    { name: "PEDIT", alias: "PE", what: "Edit a polyline — also has a Join option with fuzz tolerance." },
    { name: "EXPLODE", alias: "X", what: "Break a polyline back into individual segments — the inverse of JOIN." },
    { name: "OVERKILL", what: "Delete duplicate or overlapping geometry before joining." },
  ],
};

const richExtrude: RichLesson = {
  commandName: "EXTRUDE",
  learningObjective:
    "By the end of this lesson you can push a closed 2D shape into a 3D solid using the EXTRUDE command.",
  whatItIs:
    "EXTRUDE pushes a closed 2D profile (polyline, circle, region) along a height to create a 3D solid object.",
  whyWhen:
    "EXTRUDE is the entry point into 3D modelling. Walls, prisms, cylinders, custom shapes — all start as a 2D profile that gets extruded.",
  whereToFind: {
    ribbon: "3D Modeling workspace → Home tab → Modeling panel → Extrude.",
    menu: "Draw menu → Modeling → Extrude.",
    commandLine: "Type EXTRUDE and press Enter.",
    alias: "EXT (then Enter).",
  },
  vocab: [
    { term: "Profile", definition: "The closed 2D shape that gets pushed into 3D." },
    { term: "Height / depth", definition: "How far the profile travels along the extrusion direction." },
    { term: "Solid", definition: "A 3D object with volume — supports boolean operations." },
    { term: "Workspace", definition: "Preset arrangement of ribbon panels. Switch to '3D Modeling' for solids tools." },
  ],
  beforeYouStart: [
    "Switch workspace to '3D Modeling' (gear icon on the status bar).",
    "Draw a closed polyline or circle — open shapes will extrude into surfaces, not solids.",
    "Type VS, Enter, C, Enter to switch to Conceptual visual style so you can see solids.",
  ],
  detailedSteps: [
    {
      title: "Switch to 3D Modeling workspace",
      instruction: "Click the gear icon on the status bar and choose '3D Modeling'.",
      explanation: "The ribbon changes to expose Modeling, Mesh and Solid Editing panels.",
      screenshot: emptyShot,
    },
    {
      title: "Draw a closed profile",
      instruction: "Draw a closed polyline (REC works) or a circle.",
      explanation: "EXTRUDE only produces a solid if the profile is closed. Open profiles become surfaces.",
      screenshot: emptyShot,
    },
    {
      title: "Start the EXTRUDE command",
      instruction: "Type EXT and press Enter.",
      explanation: "The command line reads 'Select objects to extrude:'.",
      screenshot: emptyShot,
    },
    {
      title: "Select the profile",
      instruction: "Click the closed shape and press Enter.",
      explanation: "AutoCAD now prompts for an extrusion height and shows a live preview as you move the cursor.",
      screenshot: emptyShot,
    },
    {
      title: "Type the height",
      instruction: "Type 50 and press Enter.",
      explanation: "The profile becomes a 50-unit tall solid. Type a negative number to extrude downward.",
      screenshot: emptyShot,
    },
    {
      title: "Switch visual style to Conceptual",
      instruction: "Type VS, Enter, C, Enter.",
      explanation: "Conceptual shades the solid so you can actually see its volume.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "EXTRUDE produces a surface, not a solid.", fix: "Your profile wasn't closed. JOIN the segments into a single closed polyline first." },
    { mistake: "Solid is invisible.", fix: "You're still in 2D Wireframe visual style — switch to Conceptual (VS → C)." },
    { mistake: "Solid extrudes the wrong way.", fix: "Type a negative height, or rotate the view (ViewCube) before extruding." },
  ],
  troubleshooting: [
    { problem: "AutoCAD says 'object is not closed'.", cause: "There's a gap in the polyline.", fix: "Run JOIN with OSNAP first, or use BOUNDARY to make a closed polyline from a hatchable region." },
    { problem: "Solid looks flat from this angle.", cause: "You're looking down the extrusion axis.", fix: "Use the ViewCube to orbit to a 3/4 view." },
  ],
  practiceExercise: {
    title: "Hexagon → 100-unit tall prism",
    steps: [
      "Switch to 3D Modeling workspace.",
      "Type POLYGON, Enter, 6, Enter — draw a hexagon.",
      "Type EXT, Enter. Select the hexagon. Enter.",
      "Type 100 and Enter.",
      "Switch visual style to Conceptual.",
    ],
    success: "A solid hexagonal prism, 100 units tall, shaded so you can see all three visible faces.",
  },
  proTips: [
    "EXTRUDE has a Taper option — type T inside the command for an angled extrusion.",
    "EXTRUDE has a Path option — type P to extrude along an existing line or polyline.",
    "Use PRESSPULL as a quick alternative for face-based push/pull modelling.",
  ],
  relatedCommands: [
    { name: "PRESSPULL", what: "Push or pull a face by clicking and dragging it." },
    { name: "REVOLVE", alias: "REV", what: "Sweep a profile around an axis to make a solid of revolution." },
    { name: "UNION", alias: "UNI", what: "Combine two solids into one." },
  ],
};

const richPolyline: RichLesson = {
  commandName: "POLYLINE",
  learningObjective:
    "By the end of this lesson you can draw connected line and arc segments as a single polyline using the PLINE command and its options.",
  whatItIs:
    "PLINE creates a polyline — a single object made of connected straight and/or curved segments. Unlike LINE, every segment is part of the same object.",
  whyWhen:
    "Use PLINE whenever you need a closed shape, a single editable boundary, or a path with mixed line+arc segments — boundaries, hatches, sections, outlines.",
  whereToFind: {
    ribbon: "Home tab → Draw panel → Polyline button.",
    menu: "Draw menu → Polyline.",
    commandLine: "Type PLINE and press Enter.",
    alias: "PL (then Enter).",
  },
  vocab: [
    { term: "Polyline", definition: "A connected sequence of line and arc segments treated as one object." },
    { term: "Vertex", definition: "A point where two segments of a polyline meet." },
    { term: "Arc segment", definition: "A curved part of a polyline, created with the A option mid-command." },
    { term: "Width", definition: "A polyline can have a non-zero thickness — set with the W option." },
  ],
  beforeYouStart: [
    "Press F8 to enable ORTHO for clean horizontal/vertical segments.",
    "Turn OSNAP on so vertices land on real geometry.",
    "Have a sketch or plan of the shape you want to draw.",
  ],
  detailedSteps: [
    {
      title: "Start the PLINE command",
      instruction: "Type PL and press Enter.",
      explanation: "The command line reads 'Specify start point:'.",
      screenshot: emptyShot,
    },
    {
      title: "Click the start point",
      instruction: "Click anywhere in the drawing area.",
      explanation: "AutoCAD now prompts for the next point with extra option keywords in brackets.",
      screenshot: emptyShot,
    },
    {
      title: "Draw straight segments",
      instruction: "Click further points, or type relative coordinates like @100,0 Enter to add precise segments.",
      explanation: "Every click adds a vertex. The whole chain stays a single polyline.",
      screenshot: emptyShot,
    },
    {
      title: "Add a curved segment with the Arc option",
      instruction: "Type A and press Enter. Click an endpoint for the arc, or type a coordinate.",
      explanation: "The cursor previews an arc tangent to the previous segment. Type L Enter to switch back to straight segments.",
      screenshot: emptyShot,
    },
    {
      title: "Close the polyline",
      instruction: "Type C and press Enter.",
      explanation: "C closes the chain back to the very first vertex and ends the command — leaving you a single closed polyline.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "Using LINE when you needed a single closed shape.", fix: "Restart with PLINE so the result is one polyline you can HATCH or EXTRUDE." },
    { mistake: "Forgetting to type C to close.", fix: "Type C, Enter on the last prompt — don't manually click back to the start point." },
    { mistake: "Mixing Arc and Line options and getting confused.", fix: "Read the command line — it always tells you which mode you're in." },
  ],
  troubleshooting: [
    { problem: "Pressing Enter early ended the polyline.", cause: "Enter ends PLINE at any point.", fix: "Press Ctrl + Z to undo and resume — or restart with PLINE." },
    { problem: "My polyline has visible width I didn't want.", cause: "The W option was set earlier in the command.", fix: "Restart PLINE, or use PEDIT → Width 0 to clear it." },
  ],
  practiceExercise: {
    title: "Draw an L-shape with POLYLINE and close it",
    steps: [
      "Type PL, Enter. Click a start point.",
      "Type @100,0 Enter, @0,50 Enter, @50,0 Enter, @0,50 Enter, @-150,0 Enter.",
      "Type C, Enter to close.",
    ],
    success: "A closed L-shaped polyline you can select with a single click.",
  },
  proTips: [
    "Inside PLINE type W to set a non-zero width — useful for arrows and emphasis lines.",
    "Inside PLINE type U to undo just the last segment without leaving the command.",
    "Use PEDIT to convert old LINE chains into a polyline after the fact.",
  ],
  relatedCommands: [
    { name: "PEDIT", alias: "PE", what: "Edit, join, smooth or change width of an existing polyline." },
    { name: "EXPLODE", alias: "X", what: "Break a polyline back into individual segments." },
    { name: "SPLINE", alias: "SPL", what: "Draw a smooth curve through control points." },
  ],
};

const richOffsetMirror: RichLesson = {
  commandName: "OFFSET + MIRROR",
  learningObjective:
    "By the end of this lesson you can create parallel copies at a fixed distance with OFFSET, and reflected copies across a line with MIRROR.",
  whatItIs:
    "OFFSET creates a new object parallel to an existing one at a chosen distance. MIRROR creates a reflected duplicate across a chosen axis line.",
  whyWhen:
    "Use OFFSET for wall thicknesses, contour lines, padding and inset shapes. Use MIRROR for symmetry — anything with a left/right or top/bottom mirror image.",
  whereToFind: {
    ribbon: "Home tab → Modify panel → Offset / Mirror buttons.",
    menu: "Modify menu → Offset / Mirror.",
    commandLine: "Type OFFSET or MIRROR and press Enter.",
    alias: "O for OFFSET, MI for MIRROR.",
  },
  vocab: [
    { term: "Offset distance", definition: "How far the new parallel object is from the source." },
    { term: "Side to offset", definition: "Which side of the source the new object lands on — picked by a click." },
    { term: "Mirror line", definition: "The two-point axis MIRROR reflects across." },
  ],
  beforeYouStart: [
    "Have at least one drawn object (line, polyline, circle).",
    "Turn OSNAP on so the mirror axis snaps to real geometry.",
    "Decide the offset distance before starting OFFSET.",
  ],
  detailedSteps: [
    {
      title: "Start the OFFSET command",
      instruction: "Type O and press Enter.",
      explanation: "The command line reads 'Specify offset distance or [Through]:'.",
      screenshot: emptyShot,
    },
    {
      title: "Type the offset distance",
      instruction: "Type 10 and press Enter.",
      explanation: "Every offset in this run will be 10 units. Type a different number on the next OFFSET command if needed.",
      screenshot: emptyShot,
    },
    {
      title: "Pick the object to offset",
      instruction: "Click the line, polyline or circle you want to copy.",
      explanation: "AutoCAD now prompts for which side the new offset should appear on.",
      screenshot: emptyShot,
    },
    {
      title: "Click the side",
      instruction: "Move the cursor to the side you want the new object on and click.",
      explanation: "A new parallel object appears at the chosen distance on the chosen side. The command stays active for more offsets — press Enter to end it.",
      screenshot: emptyShot,
    },
    {
      title: "Start MIRROR",
      instruction: "Type MI and press Enter. Select the objects to mirror, press Enter.",
      explanation: "AutoCAD now prompts for the first point of the mirror line.",
      screenshot: emptyShot,
    },
    {
      title: "Define the mirror line",
      instruction: "Click two points to define the reflection axis. Type N (No) when asked whether to delete the source.",
      explanation: "A reflected duplicate appears across the axis. Type Y instead if you wanted to move-and-flip rather than copy-and-flip.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "Selecting an object before typing the distance in OFFSET.", fix: "OFFSET asks for distance first — type the number, Enter, then pick." },
    { mistake: "MIRROR axis picked at random.", fix: "Snap to real geometry (midpoint, endpoint) so the symmetry is exact." },
    { mistake: "Accidentally deleting the source in MIRROR.", fix: "Press Y/N carefully at the final 'Erase source' prompt." },
  ],
  troubleshooting: [
    { problem: "OFFSET says 'cannot offset that object'.", cause: "The source isn't supported (e.g. a block or hatch).", fix: "Explode it first, or use COPY with a typed displacement instead." },
    { problem: "Mirrored text reads backwards.", cause: "MIRRTEXT is set to 1.", fix: "Type MIRRTEXT, Enter, set to 0 — text will stay readable after mirroring." },
  ],
  practiceExercise: {
    title: "Mirror half a butterfly",
    steps: [
      "Draw the left half of a butterfly outline with PLINE.",
      "Type MI, Enter. Select the polyline, Enter.",
      "Snap two points along the vertical axis of symmetry.",
      "Press N when asked to delete the source.",
    ],
    success: "A symmetrical butterfly with both wings — the right side a perfect reflection of the left.",
  },
  proTips: [
    "OFFSET has a Through option — type T to offset by clicking a point instead of typing a distance.",
    "Set MIRRTEXT to 0 once per drawing so any mirrored text stays readable.",
    "Use OFFSET on a closed polyline to create concentric inner/outer boundaries in one click.",
  ],
  relatedCommands: [
    { name: "ARRAY", alias: "AR", what: "Create rectangular or polar patterns of copies." },
    { name: "COPY", alias: "CO", what: "Duplicate objects without parallel offset or reflection." },
    { name: "ROTATE", alias: "RO", what: "Rotate objects around a base point." },
  ],
};

const richFilletChamfer: RichLesson = {
  commandName: "FILLET + CHAMFER",
  learningObjective:
    "By the end of this lesson you can round corners between two lines with FILLET and bevel them with CHAMFER, each at a chosen size.",
  whatItIs:
    "FILLET replaces a sharp corner between two objects with a smooth arc of a chosen radius. CHAMFER replaces it with a straight bevel cut at chosen distances.",
  whyWhen:
    "Manufacturing parts almost never have perfectly sharp corners — they're rounded (filleted) or bevelled (chamfered) for safety, strength and casting. Use FILLET and CHAMFER to model real corners.",
  whereToFind: {
    ribbon: "Home tab → Modify panel → Fillet / Chamfer dropdown.",
    menu: "Modify menu → Fillet / Chamfer.",
    commandLine: "Type FILLET or CHAMFER and press Enter.",
    alias: "F for FILLET, CHA for CHAMFER.",
  },
  vocab: [
    { term: "Radius", definition: "The size of the rounded corner created by FILLET." },
    { term: "Distance", definition: "How far back from the corner each line is cut by CHAMFER." },
    { term: "Trim mode", definition: "Whether AutoCAD shortens the source lines back to the new corner. On by default." },
  ],
  beforeYouStart: [
    "Draw two intersecting (or near-intersecting) lines.",
    "Decide on a radius (FILLET) or distance (CHAMFER) before starting the command.",
    "Turn OSNAP off if you've been getting accidental snap picks on nearby geometry.",
  ],
  detailedSteps: [
    {
      title: "Start the FILLET command",
      instruction: "Type F and press Enter.",
      explanation: "The command line shows the current radius — likely 0.",
      screenshot: emptyShot,
    },
    {
      title: "Set the radius",
      instruction: "Type R, Enter. Type 10, Enter.",
      explanation: "Every fillet in this run will use a 10-unit arc until you change it again.",
      screenshot: emptyShot,
    },
    {
      title: "Pick the two lines",
      instruction: "Click the first line, then click the second line.",
      explanation: "The corner is replaced by a 10-unit arc tangent to both lines.",
      screenshot: emptyShot,
    },
    {
      title: "Start the CHAMFER command",
      instruction: "Type CHA and press Enter.",
      explanation: "CHAMFER stores two distances — one for each side of the bevel.",
      screenshot: emptyShot,
    },
    {
      title: "Set the distances",
      instruction: "Type D, Enter. Type 10, Enter. Type 10, Enter.",
      explanation: "Equal distances give a 45° bevel. Unequal distances give an asymmetric bevel.",
      screenshot: emptyShot,
    },
    {
      title: "Pick the two lines to chamfer",
      instruction: "Click the first line, then the second line.",
      explanation: "The corner becomes a straight bevel cut at the chosen distances.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "Radius left at 0 — the corner just becomes sharp.", fix: "Type R, Enter, then a real radius before picking the lines." },
    { mistake: "Clicking the wrong end of a line.", fix: "Click closer to the end you want to keep — the other end gets trimmed." },
    { mistake: "Trim mode off without realising.", fix: "Type T, Enter, T, Enter to turn trimming back on so the source lines are shortened to the new corner." },
  ],
  troubleshooting: [
    { problem: "Nothing happens after I pick two lines.", cause: "Radius is 0 and they don't quite meet.", fix: "Set a non-zero radius, or extend the lines so they cross first." },
    { problem: "Lines weren't trimmed.", cause: "Trim mode was set to No trim.", fix: "Inside the command type T, Enter, T, Enter (Trim on)." },
  ],
  practiceExercise: {
    title: "Fillet all corners of a rectangle with R15",
    steps: [
      "Draw a rectangle with REC.",
      "Type F, Enter.",
      "Type R, Enter. Type 15, Enter.",
      "Type P, Enter (Polyline option) and click the rectangle.",
    ],
    success: "Every corner of the rectangle is rounded with a 15-unit arc in one click.",
  },
  proTips: [
    "Inside FILLET, use the Polyline option (P) to fillet every corner of a closed polyline at once.",
    "Hold Shift while picking the second line to apply a radius of 0 — quick way to clean up a corner without changing the stored radius.",
    "FILLET works on parallel lines too — it joins them with a half-circle.",
  ],
  relatedCommands: [
    { name: "BLEND", what: "Connect two open curves with a smooth spline." },
    { name: "TRIM", alias: "TR", what: "Cut back overshooting lines manually." },
    { name: "EXTEND", alias: "EX", what: "Lengthen lines to meet another." },
  ],
};

const richArrayReview: RichLesson = {
  commandName: "ARRAY",
  learningObjective:
    "By the end of this lesson you can use ARRAY to create rectangular and polar patterns of objects, and review your dimension style.",
  whatItIs:
    "ARRAY creates a controlled pattern of copies — either in rows and columns (rectangular), around a centre (polar), or along a path. The pattern is associative: edit one source, the whole pattern updates.",
  whyWhen:
    "Use ARRAY for anything that repeats with a regular spacing — bolt circles, fence posts, parking spaces, ceiling tiles, columns.",
  whereToFind: {
    ribbon: "Home tab → Modify panel → Array dropdown (Rectangular / Polar / Path).",
    menu: "Modify menu → Array.",
    commandLine: "Type ARRAY and press Enter.",
    alias: "AR (then Enter).",
  },
  vocab: [
    { term: "Rectangular array", definition: "Copies arranged in rows and columns." },
    { term: "Polar array", definition: "Copies arranged around a centre point." },
    { term: "Path array", definition: "Copies arranged evenly along a chosen curve." },
    { term: "Associative", definition: "The pattern stays editable as a single object after creation." },
  ],
  beforeYouStart: [
    "Have a source object drawn (circle, block, polyline).",
    "Decide the pattern: rectangular, polar or path.",
    "Pick a meaningful base/centre point — symmetry makes ARRAY much cleaner.",
  ],
  detailedSteps: [
    {
      title: "Start the ARRAY Command",
      instruction: "Type AR and press Enter.",
      explanation: "AutoCAD asks 'Select objects:'.",
      screenshot: emptyShot,
    },
    {
      title: "Select the Source Object",
      instruction: "Click the object(s) to array and press Enter.",
      explanation: "The command line then asks which type of array — Rectangular, Polar or Path.",
      screenshot: emptyShot,
    },
    {
      title: "Choose an Array Type",
      instruction: "Type PO, Enter.",
      explanation: "Polar arranges copies in a ring around a centre point.",
      screenshot: emptyShot,
    },
    {
      title: "Review Rectangular, Path, and Polar",
      instruction: "Snap to the point you want the copies to rotate around.",
      explanation: "AutoCAD previews the pattern with a default count and fill angle.",
      screenshot: emptyShot,
    },
    {
      title: "Adjust Count and Spacing",
      instruction: "On the ribbon, set Items to 8 and Fill to 360.",
      explanation: "Eight evenly-spaced copies spread around a full circle.",
      screenshot: emptyShot,
    },
    {
      title: "Finish the Array",
      instruction: "Press Enter to commit the array.",
      explanation: "The pattern is now a single associative array object — double-click it to re-edit later.",
      screenshot: emptyShot,
    },
    {
      title: "Add and Review Dimensions",
      instruction: "Type D, Enter. Inspect text height, arrow size and units. Adjust to suit your plot scale.",
      explanation: "A consistent dimension style across the drawing is what separates beginner from professional output.",
      screenshot: emptyShot,
    },
  ],
  visualReference: emptyShot,
  commonMistakes: [
    { mistake: "Negative spacing in a rectangular array — copies overlap.", fix: "Use positive spacing in both directions, or set count to 1 in one direction." },
    { mistake: "Polar centre snapped to the wrong point.", fix: "Turn OSNAP on and snap to a true centre or intersection." },
    { mistake: "Editing one copy without realising it changes all of them.", fix: "ARRAY is associative — use ARRAYEDIT, or EXPLODE the array first if you really want independent copies." },
  ],
  troubleshooting: [
    { problem: "Pattern looks rotated wrong.", cause: "'Rotate items' is on/off in the wrong state.", fix: "Use the ribbon toggle 'Rotate Items' during the polar array to flip behaviour." },
    { problem: "Array doesn't appear.", cause: "Spacing is too small to see at the current zoom.", fix: "Run ZOOM EXTENTS (Z → E) and verify the count and spacing on the ribbon." },
  ],
  practiceExercise: {
    title: "Polar array a circle 8 times",
    steps: [
      "Draw a circle of radius 10 offset from the origin.",
      "Type AR, Enter. Select the circle. Enter.",
      "Type PO, Enter.",
      "Snap to the drawing origin as the centre.",
      "Set Items 8, Fill 360, press Enter.",
    ],
    success: "Eight evenly-spaced circles ring around the origin — a clean polar pattern.",
  },
  proTips: [
    "Double-click any associative array to open ARRAYEDIT and tweak count or spacing.",
    "Use ARRAYPATH to distribute objects along a curved path.",
    "EXPLODE an array if you want to edit copies individually — but you lose associativity.",
  ],
  relatedCommands: [
    { name: "ARRAYEDIT", what: "Edit an associative array's count, spacing or source." },
    { name: "ARRAYPATH", what: "Distribute copies along a curve." },
    { name: "DIMSTYLE", alias: "D", what: "Open Dimension Style Manager." },
  ],
};
export type MemberLessonBody = Pick<Lesson, "objective" | "steps" | "mistake" | "challenge" | "rich" | "media">;

export const memberLessonBodies: Record<string, MemberLessonBody> = {
  "rectangle": {
    objective: "Use the RECTANGLE command with a typed relative second corner.",
    steps: [
      "Type REC, press Enter.",
      "Click a first corner.",
      "Type @200,100 and press Enter for the opposite corner.",
      "Click any edge to confirm the result is one closed polyline.",
    ],
    mistake: "Drawing four LINE segments when REC would have made a single closed polyline.",
    challenge: "Build a 400×250 frame with a 400×40 title bar snapped to its bottom-left.",
    rich: richRectangle,
  },
  "trim": {
    objective: "Use TRIM to remove overshoots between intersecting objects.",
    steps: [
      "Draw two crossing lines.",
      "Type TR and press Enter.",
      "Click the segment(s) you want to remove.",
      "Press Enter or Esc when finished.",
    ],
    mistake: "In Standard mode, pressing Enter only once — Standard TRIM expects cutting edges first, so press Enter twice.",
    challenge: "Draw a tic-tac-toe grid and TRIM it down to a plus sign.",
    rich: richTrim,
  },
  "move-copy": {
    objective: "Use MOVE (M) and COPY (CO) with base points.",
    steps: [
      "Select an object. Type M, press Enter.",
      "Click a base point, then click destination.",
      "Repeat with CO for COPY.",
    ],
    mistake: "Picking a random base point — always use a corner or endpoint.",
    challenge: "Copy a circle 5 times in a horizontal row, 100 units apart.",
    rich: richMoveCopy,
  },
  "osnap": {
    objective: "Enable OSNAP for endpoints, midpoints, centers.",
    steps: [
      "Press F3 to toggle OSNAP on.",
      "Right-click the OSNAP icon on the status bar.",
      "Enable Endpoint, Midpoint, Center, Intersection.",
      "Hover over geometry — colored markers appear when you snap.",
    ],
    mistake: "Drawing without OSNAP — your geometry will never connect.",
    challenge: "Draw a triangle with vertices snapped to three existing circle centers.",
    rich: richOsnap,
  },
  "layers": {
    objective: "Create layers with colors and assign objects to them.",
    steps: [
      "Type LA, press Enter to open Layer Properties.",
      "Create new layers: Walls (white), Doors (cyan), Dims (red).",
      "Select an object, then pick a layer from the dropdown.",
    ],
    mistake: "Drawing everything on Layer 0. Always switch layers first.",
    challenge: "Move 3 existing objects each to a different new layer.",
    rich: richLayers,
  },
  "dim-text": {
    objective: "Use DIM and TEXT to label drawings.",
    steps: [
      "Type DIM, press Enter.",
      "Click two endpoints to dimension a line.",
      "Type TEXT, click a location, set height 10, type your label.",
    ],
    mistake: "Tiny text that's invisible when zoomed out — bump up the height.",
    challenge: "Fully dimension a 100x200 rectangle with a title block.",
    rich: richDimText,
  },
  "hatch": {
    objective: "Use HATCH to fill enclosed regions.",
    steps: [
      "Type H, press Enter.",
      "Pick a pattern (e.g., ANSI31).",
      "Click inside a closed boundary.",
      "Press Enter to confirm.",
    ],
    mistake: "HATCH fails on open shapes — close all gaps first.",
    challenge: "Hatch a rectangle with ANSI31 at 45 degrees.",
    rich: richHatch,
  },
  "blocks": {
    objective: "Create and insert BLOCKs.",
    steps: [
      "Select objects to group.",
      "Type B, press Enter.",
      "Name your block, pick a base point, click OK.",
      "Type I to insert it elsewhere.",
    ],
    mistake: "Forgetting the base point — your block inserts off-center.",
    challenge: "Make a chair block and insert it 4 times around a table.",
    rich: richBlocks,
  },
  "join": {
    objective: "Use JOIN (J) to merge connected lines.",
    steps: [
      "Type J, press Enter.",
      "Select all connected segments.",
      "Press Enter — they become a single polyline.",
    ],
    mistake: "JOIN says '0 joined' when endpoints don't touch — use OSNAP first.",
    challenge: "Draw 4 lines that form a square and JOIN them into one polyline.",
    media: {
      hero: joinAfter.url,
      action: { src: joinAction.url, caption: "Each line starts as a separate object — select them all, then run JOIN." },
      before: { src: joinAction.url, caption: "Before: four separate line segments." },
      after: { src: joinAfter.url, caption: "After: a single closed polyline you can edit as one object." },
      error: { src: joinError.url, caption: "If endpoints don't touch exactly, JOIN fails — snap them first with OSNAP (F3)." },
    },
    rich: richJoin,
  },
  "extrude": {
    objective: "Use EXTRUDE on a closed polyline.",
    steps: [
      "Switch workspace to 3D Modeling.",
      "Draw a closed polyline or use a circle.",
      "Type EXT, press Enter, select object.",
      "Type a height like 50 and press Enter.",
      "Type VS then C for Conceptual view.",
    ],
    mistake: "EXTRUDE only works on CLOSED shapes — JOIN first.",
    challenge: "Extrude a hexagon to 100 units tall.",
    media: {
      hero: extrudeAfter.url,
      action: { src: extrudeAction.url, caption: "EXTRUDE → click the closed shape → drag upward to set height." },
      before: { src: extrudeBefore.url, caption: "Before: a flat 2D closed shape." },
      after: { src: extrudeAfter.url, caption: "After: the shape pushed into a 3D solid." },
    },
    rich: richExtrude,
  },
  "polyline-rect": {
    objective: "Use PL with the Arc, Close and Width options.",
    steps: [
      "Type PL, press Enter, click points to draw.",
      "Type C to close back to start.",
      "Try the A (Arc) option mid-polyline to add a curved segment.",
    ],
    mistake: "Using LINE when you need a single closed shape — pick PLINE instead.",
    challenge: "Draw an L-shape with POLYLINE and close it.",
    rich: richPolyline,
  },
  "offset-mirror": {
    objective: "Use OFFSET (O) and MIRROR (MI).",
    steps: [
      "Type O, press Enter, type distance like 10.",
      "Select an object, click which side to offset.",
      "Type MI, select objects, click two points to define mirror line.",
    ],
    mistake: "Forgetting to set distance before selecting in OFFSET.",
    challenge: "Mirror half a butterfly to make a full symmetrical one.",
    rich: richOffsetMirror,
  },
  "fillet-chamfer": {
    objective: "Use FILLET (F) and CHAMFER (CHA).",
    steps: [
      "Type F, press Enter, type R for radius, set value.",
      "Click two intersecting lines.",
      "Repeat with CHA for chamfered corners.",
    ],
    mistake: "Setting radius 0 by accident — your corner just becomes sharp.",
    challenge: "Fillet all 4 corners of a rectangle with radius 15.",
    rich: richFilletChamfer,
  },
  "array-review": {
    objective: "Use ARRAY (AR) and check your dimension style.",
    steps: [
      "Type AR, select object, pick Rectangular or Polar.",
      "Set rows, columns, and spacing.",
      "Review DIM style with D command.",
    ],
    mistake: "Negative spacing in ARRAY — it overlaps everything.",
    challenge: "Polar array a circle 8 times around a center point.",
    rich: richArrayReview,
  },
};

export const memberLessonQuizzes: Record<string, LessonQuizQ[]> = {
  rectangle: [
    { q: "REC asks for which two inputs?", choices: ["Centre and radius", "Two opposite corners", "Three corners", "A length only"], answer: 1, xp: 10, explanation: "RECTANG is defined by two diagonally opposite corners." },
    { q: "What does the result of REC behave as?", choices: ["Four separate lines", "A single closed polyline", "An infinite construction line", "A block"], answer: 1, xp: 10, explanation: "RECTANG produces a single closed polyline — handy for HATCH, FILLET and OFFSET." },
    { q: "Inside REC, which option lets you type length and width separately?", choices: ["A (Area)", "D (Dimensions)", "R (Rotation)", "F (Fillet)"], answer: 1, xp: 10, explanation: "The Dimensions option prompts for length then width instead of the second corner." },
  ],
  trim: [
    { q: "In Standard mode, how many times do you press Enter to select 'all' as cutting edges?", choices: ["Once", "Twice", "Three times", "Hold Shift+Enter"], answer: 1, xp: 10, explanation: "In Standard TRIM, type TR then press Enter twice — the second Enter selects every visible object as cutting edges." },
    { q: "In Quick mode (default in modern AutoCAD), what acts as a cutting edge?", choices: ["Nothing — you must pick edges", "Only objects on the current layer", "Every visible object", "Only locked objects"], answer: 2, xp: 10, explanation: "Quick mode treats every visible object as a cutting edge automatically — you just click what to remove." },
    { q: "Holding Shift while clicking inside TRIM does what?", choices: ["Deletes the object entirely", "Switches to EXTEND for that pick", "Cancels the command", "Selects a layer"], answer: 1, xp: 10, explanation: "Shift-click inside TRIM extends instead of trims, so you don't need to switch commands." },
  ],
  "move-copy": [
    { q: "What is the keyboard alias for COPY?", choices: ["C", "CO", "CP", "MV"], answer: 1, xp: 10, explanation: "CO is the standard AutoCAD alias for COPY. C is reserved for CIRCLE." },
    { q: "Why should you pick a snapped base point?", choices: ["So the object can be deleted", "So the move is precise and repeatable", "To change its color", "To freeze it"], answer: 1, xp: 10, explanation: "Picking a corner/endpoint as base point gives you a deterministic, repeatable offset." },
  ],
  osnap: [
    { q: "Which function key toggles OSNAP on/off?", choices: ["F1", "F3", "F7", "F11"], answer: 1, xp: 10, explanation: "F3 toggles object snapping. F11 toggles object snap tracking." },
    { q: "Drawing without OSNAP usually causes what problem?", choices: ["Slow zoom", "Geometry that doesn't actually connect", "Locked layers", "Hidden objects"], answer: 1, xp: 10, explanation: "Without snapping, endpoints land a fraction off — which breaks TRIM, JOIN, EXTRUDE." },
  ],
  layers: [
    { q: "Which command opens Layer Properties?", choices: ["L", "LA", "LP", "LAY"], answer: 1, xp: 10, explanation: "LA is the alias for LAYER, which opens Layer Properties Manager." },
    { q: "What is the main purpose of layers?", choices: ["Speed up file save", "Organize and control objects", "Round corners", "Change units"], answer: 1, xp: 10, explanation: "Layers group related geometry so you can color, freeze, or lock it together." },
  ],
  "dim-text": [
    { q: "What does DIM expect you to click?", choices: ["A layer", "Two endpoints to dimension between", "A color", "A pattern"], answer: 1, xp: 10, explanation: "DIM measures the distance between two picked points." },
    { q: "Why bump up text height?", choices: ["Faster zoom", "So it stays readable when zoomed out", "To save the file", "To enable hatching"], answer: 1, xp: 10, explanation: "Plot scale matters — tiny text becomes invisible on a printed sheet." },
  ],
  hatch: [
    { q: "HATCH requires the target region to be…", choices: ["Open", "Closed", "On Layer 0", "3D"], answer: 1, xp: 10, explanation: "Patterns can only fill an enclosed boundary. Close any gaps first." },
    { q: "Where do you click after picking a pattern?", choices: ["A boundary edge", "Inside the closed region", "Outside the region", "Anywhere"], answer: 1, xp: 10, explanation: "Click inside the enclosed area — HATCH detects the boundary around your pick." },
  ],
  blocks: [
    { q: "Which command creates a block?", choices: ["B", "BL", "BLK", "BC"], answer: 0, xp: 10, explanation: "B (BLOCK) opens the Block Definition dialog." },
    { q: "What is the base point used for?", choices: ["Layer assignment", "Insertion alignment", "Color", "Snap mode"], answer: 1, xp: 10, explanation: "The base point is the handle AutoCAD uses every time you insert the block." },
  ],
  join: [
    { q: "JOIN fails with '0 joined'. Most likely cause?", choices: ["Wrong layer", "Endpoints don't touch", "Block is locked", "Hatching"], answer: 1, xp: 10, explanation: "Segments must share an endpoint exactly. Snap them with OSNAP first." },
    { q: "After JOIN succeeds, the result is…", choices: ["A block", "A single polyline", "A hatch", "A dimension"], answer: 1, xp: 10, explanation: "Joined collinear lines become a single polyline you can edit as one." },
  ],
  extrude: [
    { q: "EXTRUDE only works on what kind of shape?", choices: ["Open", "Closed", "Hatched", "Dimensioned"], answer: 1, xp: 10, explanation: "You need a closed 2D region (polyline, circle, region) before EXTRUDE can run." },
    { q: "Which workspace lets you see 3D solids easily?", choices: ["Drafting & Annotation", "3D Modeling", "AutoCAD Classic", "Sheet Set"], answer: 1, xp: 10, explanation: "Switch to 3D Modeling so the ribbon, view cube and conceptual shading become available." },
  ],
  "polyline-rect": [
    { q: "Inside PL, which option closes the polyline back to start?", choices: ["E", "C", "X", "L"], answer: 1, xp: 10, explanation: "Type C inside the PL command to close the polyline." },
    { q: "REC asks for…", choices: ["Three corners", "Two opposite corners", "A radius", "A length only"], answer: 1, xp: 10, explanation: "Rectangle is defined by two diagonally opposite corners." },
  ],
  "offset-mirror": [
    { q: "What do you type first inside OFFSET?", choices: ["A layer", "A distance", "A pattern", "A radius"], answer: 1, xp: 10, explanation: "OFFSET asks for the offset distance before selecting the source object." },
    { q: "MIRROR needs which input?", choices: ["A radius", "Two points (mirror line)", "An angle", "A scale"], answer: 1, xp: 10, explanation: "Two picked points define the axis the geometry is reflected across." },
  ],
  "fillet-chamfer": [
    { q: "What does FILLET do?", choices: ["Adds text", "Rounds a corner with a radius", "Joins layers", "Mirrors objects"], answer: 1, xp: 10, explanation: "FILLET replaces a sharp corner with a tangent arc of a given radius." },
    { q: "If FILLET radius is 0, the corner becomes…", choices: ["A perfect circle", "A sharp 90° corner", "Hatched", "Deleted"], answer: 1, xp: 10, explanation: "Radius 0 essentially TRIM/EXTENDs the two lines into a clean corner." },
  ],
  "array-review": [
    { q: "ARRAY supports which patterns?", choices: ["Only rectangular", "Only polar", "Rectangular, polar, or path", "Only along a line"], answer: 2, xp: 10, explanation: "Modern ARRAY supports rectangular, polar (circular), and path-based copies." },
    { q: "What happens if spacing is negative in a rectangular ARRAY?", choices: ["It mirrors", "Copies overlap / stack backward", "It deletes the source", "Nothing"], answer: 1, xp: 10, explanation: "Negative spacing reverses direction so copies grow back toward the origin and overlap." },
  ],
};

export const memberProjectSteps: Record<string, string[]> = {
  "phone-stand": [
      "Draw a triangular side profile with POLYLINE.",
      "FILLET the back corner.",
      "Dimension all sides.",
    ],
  "car-outline": [
      "Draw the body profile with POLYLINE and ARC.",
      "Add two wheel circles.",
      "MIRROR windows if needed.",
    ],
  "room": [
      "Use RECTANGLE to draw the outside walls of the room.",
      "Use TRIM to cut a small gap in one wall for the door opening.",
      "Use ARC to draw the curved door swing from one side of the opening.",
      "Insert furniture BLOCKS, like a bed, desk, chair, and cabinet.",
      "Use DIM to add measurements around the room.",
    ],
  "bracket": [
      "Draw a 200x100 plate.",
      "FILLET all corners with R10.",
      "Rectangular ARRAY 4 mounting holes of radius 5.",
    ],
};

export const memberLessonsEs: Record<string, LessonEs> = {
  rectangle: {
    objective: "Usa el comando RECTANGLE con una segunda esquina relativa escrita.",
    steps: [
      "Escribe REC y pulsa Enter.",
      "Haz clic en una primera esquina.",
      "Escribe @200,100 y pulsa Enter para la esquina opuesta.",
      "Haz clic en cualquier borde para confirmar que es una polilínea cerrada.",
    ],
    mistake: "Dibujar cuatro segmentos con LINE cuando REC habría creado una sola polilínea cerrada.",
    challenge: "Construye un marco de 400×250 con un rótulo de 400×40 anclado en la esquina inferior izquierda.",
  },
  trim: {
    objective: "Usa TRIM para eliminar sobrantes entre objetos que se cruzan.",
    steps: [
      "Dibuja dos líneas que se crucen.",
      "Escribe TR y pulsa Enter.",
      "Haz clic en el segmento (o segmentos) que quieras eliminar.",
      "Pulsa Enter o Esc al terminar.",
    ],
    mistake: "En modo Estándar, pulsar Enter una sola vez — TRIM Estándar espera primero los bordes de corte, así que pulsa Enter dos veces.",
    challenge: "Dibuja una cuadrícula de tres en raya y recórtala hasta dejar un signo +.",
  },
  "move-copy": {
    objective: "Usa MOVE (M) y COPY (CO) con puntos base.",
    steps: [
      "Selecciona un objeto. Escribe M y pulsa Enter.",
      "Haz clic en un punto base y luego en el destino.",
      "Repite con CO para COPY.",
    ],
    mistake: "Elegir un punto base al azar — usa siempre una esquina o un punto final.",
    challenge: "Copia un círculo 5 veces en una fila horizontal, separados por 100 unidades.",
  },
  osnap: {
    objective: "Activa OSNAP para puntos finales, medios y centros.",
    steps: [
      "Pulsa F3 para activar OSNAP.",
      "Haz clic derecho en el icono OSNAP de la barra de estado.",
      "Activa Endpoint, Midpoint, Center e Intersection.",
      "Pasa el cursor sobre la geometría — verás marcadores de colores cuando enganches.",
    ],
    mistake: "Dibujar sin OSNAP — tu geometría nunca conectará bien.",
    challenge: "Dibuja un triángulo con los vértices anclados a tres centros de círculos existentes.",
  },
  layers: {
    objective: "Crea capas con colores y asigna objetos a ellas.",
    steps: [
      "Escribe LA y pulsa Enter para abrir las Propiedades de capa.",
      "Crea nuevas capas: Muros (blanco), Puertas (cian), Cotas (rojo).",
      "Selecciona un objeto y elige una capa en el desplegable.",
    ],
    mistake: "Dibujar todo en la capa 0. Cambia siempre de capa primero.",
    challenge: "Mueve 3 objetos existentes a una capa nueva distinta cada uno.",
  },
  "dim-text": {
    objective: "Usa DIM y TEXT para etiquetar los dibujos.",
    steps: [
      "Escribe DIM y pulsa Enter.",
      "Haz clic en dos puntos finales para acotar una línea.",
      "Escribe TEXT, elige una ubicación, pon altura 10 y escribe tu etiqueta.",
    ],
    mistake: "Texto tan pequeño que desaparece al alejar el zoom — aumenta la altura.",
    challenge: "Acota totalmente un rectángulo de 100×200 con un cuadro de rotulación.",
  },
  hatch: {
    objective: "Usa HATCH para rellenar regiones cerradas.",
    steps: [
      "Escribe H y pulsa Enter.",
      "Elige un patrón (por ejemplo, ANSI31).",
      "Haz clic dentro de un contorno cerrado.",
      "Pulsa Enter para confirmar.",
    ],
    mistake: "HATCH falla en formas abiertas — cierra todos los huecos primero.",
    challenge: "Sombrea un rectángulo con ANSI31 a 45 grados.",
  },
  blocks: {
    objective: "Crea e inserta BLOCKs.",
    steps: [
      "Selecciona los objetos que quieras agrupar.",
      "Escribe B y pulsa Enter.",
      "Nombra tu bloque, elige un punto base y haz clic en OK.",
      "Escribe I para insertarlo en otro sitio.",
    ],
    mistake: "Olvidar el punto base — el bloque se insertará descentrado.",
    challenge: "Crea un bloque de silla e insértalo 4 veces alrededor de una mesa.",
  },
  join: {
    objective: "Usa JOIN (J) para unir líneas conectadas.",
    steps: [
      "Escribe J y pulsa Enter.",
      "Selecciona todos los segmentos conectados.",
      "Pulsa Enter — se convertirán en una sola polilínea.",
    ],
    mistake: "JOIN dice '0 unidos' cuando los extremos no se tocan — usa OSNAP primero.",
    challenge: "Dibuja 4 líneas que formen un cuadrado y únelas en una sola polilínea con JOIN.",
  },
  extrude: {
    objective: "Usa EXTRUDE sobre una polilínea cerrada.",
    steps: [
      "Cambia el espacio de trabajo a Modelado 3D.",
      "Dibuja una polilínea cerrada o usa un círculo.",
      "Escribe EXT, pulsa Enter y selecciona el objeto.",
      "Escribe una altura como 50 y pulsa Enter.",
      "Escribe VS y luego C para la vista Conceptual.",
    ],
    mistake: "EXTRUDE solo funciona en formas CERRADAS — usa JOIN primero.",
    challenge: "Extruye un hexágono a 100 unidades de altura.",
  },
  "polyline-rect": {
    objective: "Usa PL con las opciones Arco, Cerrar y Ancho.",
    steps: [
      "Escribe PL, pulsa Enter y haz clic en varios puntos para dibujar.",
      "Escribe C para cerrar de vuelta al inicio.",
      "Prueba la opción A (Arco) a mitad de la polilínea para añadir un tramo curvo.",
    ],
    mistake: "Usar LINE cuando necesitas una sola forma cerrada — mejor usa PLINE.",
    challenge: "Dibuja una forma en L con POLYLINE y ciérrala.",
  },
  "offset-mirror": {
    objective: "Usa OFFSET (O) y MIRROR (MI).",
    steps: [
      "Escribe O, pulsa Enter y escribe una distancia como 10.",
      "Selecciona un objeto y haz clic hacia qué lado desplazarlo.",
      "Escribe MI, selecciona los objetos y haz clic en dos puntos para definir el eje.",
    ],
    mistake: "Olvidar definir la distancia antes de seleccionar en OFFSET.",
    challenge: "Refleja medio dibujo de una mariposa para completar una simétrica.",
  },
  "fillet-chamfer": {
    objective: "Usa FILLET (F) y CHAMFER (CHA).",
    steps: [
      "Escribe F, pulsa Enter, escribe R para radio y define el valor.",
      "Haz clic en dos líneas que se cruzan.",
      "Repite con CHA para esquinas biseladas.",
    ],
    mistake: "Poner radio 0 por error — la esquina simplemente queda en pico.",
    challenge: "Empalma las 4 esquinas de un rectángulo con radio 15.",
  },
  "array-review": {
    objective: "Usa ARRAY (AR) y revisa tu estilo de cota.",
    steps: [
      "Escribe AR, selecciona el objeto y elige Rectangular o Polar.",
      "Define filas, columnas y espaciado.",
      "Revisa el estilo de cota con el comando D.",
    ],
    mistake: "Espaciado negativo en ARRAY — se solapa todo.",
    challenge: "Haz un array polar de un círculo 8 veces alrededor de un centro.",
  },
};

export const memberProjectsEs: Record<string, ProjectEs> = {
  "phone-stand": {
    steps: [
      "Dibuja el perfil lateral triangular con POLYLINE.",
      "Aplica FILLET a la esquina trasera.",
      "Acota todos los lados.",
    ],
  },
  "car-outline": {
    steps: [
      "Dibuja el perfil de la carrocería con POLYLINE y ARC.",
      "Añade dos círculos para las ruedas.",
      "Usa MIRROR para las ventanas si hace falta.",
    ],
  },
  room: {
    steps: [
      "Usa RECTANGLE para dibujar las paredes exteriores de la habitación.",
      "Usa TRIM para recortar un pequeño hueco en una pared para la puerta.",
      "Usa ARC para dibujar el barrido curvo de la puerta desde un lado del hueco.",
      "Inserta BLOCKS de mobiliario: cama, escritorio, silla y armario.",
      "Usa DIM para añadir las medidas alrededor de la habitación.",
    ],
  },
  bracket: {
    steps: [
      "Dibuja una placa de 200×100.",
      "Aplica FILLET a todas las esquinas con R10.",
      "Haz un ARRAY rectangular de 4 agujeros de montaje de radio 5.",
    ],
  },
};

export const memberRichLessonsEs: Record<string, RichLessonEs> = {
  rectangle: {
    learningObjective:
      "Al terminar esta lección podrás ejecutar el comando RECTANGLE y dibujar un rectángulo con dimensiones exactas como una sola polilínea cerrada.",
    whatItIs:
      "RECTANGLE (alias REC, comando RECTANG) crea una polilínea rectangular cerrada preguntando por dos esquinas opuestas. Como el resultado es una polilínea, puedes empalmar, sombrear y desplazar todo en un clic.",
    whyWhen:
      "Usa RECTANGLE siempre que necesites una forma cerrada de cuatro lados limpia — muros, placas, cajetines, viewports — sin coser cuatro segmentos LINE.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Dibujo → botón Rectángulo.",
      menu: "Menú Dibujo → Rectángulo.",
      commandLine: "Escribe RECTANG (o REC) y pulsa Enter.",
      alias: "REC (y luego Enter).",
    },
    vocab: [
      { term: "Polilínea", definition: "Un objeto único formado por segmentos rectos y/o arcos conectados." },
      { term: "Forma cerrada", definition: "Una forma cuyo final coincide con su inicio, sin huecos. Necesaria para HATCH, EXTRUDE y cálculo de área." },
      { term: "Primera esquina", definition: "Cualquier esquina del rectángulo — normalmente la inferior izquierda." },
      { term: "Esquina opuesta", definition: "La esquina diagonalmente opuesta que define ancho y alto." },
      { term: "Opción Dimensiones", definition: "Una opción dentro de RECTANG que te deja escribir largo y ancho en lugar de elegir la segunda esquina." },
    ],
    beforeYouStart: [
      "Empieza un dibujo nuevo con acad.dwt.",
      "Pulsa F3 para asegurar OSNAP activo — útil si vas a enganchar la primera esquina a geometría existente.",
      "Decide el ancho y alto. Esta lección usa 200 × 100.",
    ],
    detailedSteps: [
      { title: "Iniciar el comando RECTANGLE", instruction: "Escribe REC y pulsa Enter.", explanation: "La línea de comandos dice 'RECTANG Precise primer punto de esquina o [Chaflán/Elevación/eMpalme/Grosor/Anchura]:'." },
      { title: "Elige la primera esquina", instruction: "Haz clic en cualquier lugar del área de dibujo para colocar la primera esquina.", explanation: "AutoCAD ahora pide 'Precise esquina opuesta o [Área/Dimensiones/Rotación]:' y una vista previa sigue al cursor." },
      { title: "Escribe la segunda esquina relativa", instruction: "Escribe @200,100 y pulsa Enter.", explanation: "@200,100 significa 'vete 200 unidades a la derecha y 100 hacia arriba desde la primera esquina'. El rectángulo se cierra como una sola polilínea." },
      { title: "Verifica que es una polilínea cerrada", instruction: "Pasa el cursor por cualquier borde — todo el rectángulo debería resaltarse a la vez. Haz clic para confirmar.", explanation: "Si solo se resalta un borde, dibujaste cuatro líneas separadas por error. RECTANGLE siempre produce una sola polilínea." },
    ],
    commonMistakes: [
      { mistake: "Olvidar el símbolo @ y obtener un rectángulo en el sitio equivocado.", fix: "Escribe siempre @ antes de desplazamientos relativos, por ejemplo @200,100." },
      { mistake: "Usar LINE cuatro veces en vez de REC.", fix: "Usa REC para que el resultado sea una sola polilínea cerrada — mucho más fácil de empalmar, sombrear y desplazar." },
      { mistake: "Elegir esquinas con el ratón en vez de escribir dimensiones.", fix: "Dentro de REC, escribe D, Enter, y luego largo y ancho para un tamaño exacto." },
    ],
    troubleshooting: [
      { problem: "Los bordes salen achaflanados en vez de rectos.", cause: "La opción Chaflán estaba activa de un RECTANG anterior.", fix: "Reinicia REC, escribe C, Enter, y pon ambas distancias de chaflán a 0." },
      { problem: "Las esquinas salen redondeadas.", cause: "La opción eMpalme estaba activa.", fix: "Reinicia REC, escribe F, Enter, y pon el radio de empalme a 0." },
      { problem: "Los bordes son inesperadamente gruesos.", cause: "La opción Anchura tenía un valor distinto de cero.", fix: "Reinicia REC, escribe W, Enter, y pon la anchura a 0." },
    ],
    practiceExercise: {
      title: "Marco con rotulación",
      steps: [
        "Dibuja un rectángulo de 400 × 250 como el borde exterior.",
        "Ejecuta REC de nuevo. Engancha la primera esquina al endpoint inferior izquierdo del rectángulo exterior.",
        "Escribe @400,40 y Enter para crear un rótulo de 400 × 40 en la parte inferior.",
      ],
      success: "Dos polilíneas cerradas limpias: un marco exterior y un rótulo apilado abajo a la izquierda, perfectamente alineados.",
    },
    proTips: [
      "Dentro de REC, escribe D para Dimensiones y así introducir largo y ancho en prompts separados.",
      "Dentro de REC, escribe R para Rotación y dibujar el rectángulo en cualquier ángulo sin girarlo después.",
      "EXPLODE un rectángulo solo cuando de verdad necesites editar un lado por separado — pierdes la polilínea única.",
    ],
    relatedCommands: [
      { what: "Dibuja un polígono regular (5, 6, 8 lados…) por centro y radio." },
      { what: "Dibuja una polilínea conectada arbitraria." },
      { what: "Crea una copia paralela del rectángulo por dentro o por fuera." },
    ],
  },
  trim: {
    learningObjective:
      "Al terminar esta lección podrás ejecutar el comando TRIM y eliminar limpiamente los sobrantes entre objetos que se cruzan.",
    whatItIs:
      "TRIM acorta un objeto para que termine exactamente en un borde de corte — otro objeto que lo cruza. Lo que hagas clic entre (o más allá, según el modo) de los bordes de corte se elimina.",
    whyWhen:
      "Usa TRIM cuando líneas, arcos o círculos sobresalen — un caso típico es limpiar una cuadrícula de tres en raya hasta dejar un +, o cortar una puerta en una pared.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Modificar → botón Recortar.",
      menu: "Menú Modificar → Recortar.",
      commandLine: "Escribe TRIM y pulsa Enter.",
      alias: "TR (y luego Enter).",
    },
    vocab: [
      { term: "Borde de corte", definition: "Un objeto que define dónde ocurre el recorte. Cualquier objeto que cruce el segmento vale." },
      { term: "Objeto a recortar", definition: "La parte de geometría en la que haces clic para eliminarla. Debe estar entre bordes (modo Estándar) o en cualquier parte (modo Rápido)." },
      { term: "Modo Rápido", definition: "El predeterminado en AutoCAD moderno: todos los objetos visibles actúan como borde; solo haces clic en lo que quieres borrar." },
      { term: "Modo Estándar", definition: "Comportamiento clásico: primero eliges los bordes de corte, pulsas Enter y luego haces clic en los segmentos." },
      { term: "EXTEND", definition: "El inverso de TRIM — alarga un objeto para que llegue a otro." },
    ],
    beforeYouStart: [
      "Abre un dibujo nuevo y dibuja dos LINEs que se crucen claramente.",
      "Confirma que OSNAP está activo (F3) para que los clics futuros se comporten bien.",
      "Comprueba en qué modo TRIM estás. El predeterminado en AutoCAD 2024+ es Rápido.",
    ],
    detailedSteps: [
      { title: "Preparar dos líneas que se cruzan", instruction: "Escribe LINE, Enter. Dibuja una línea horizontal. Enter para terminar. Ejecuta LINE otra vez y dibuja una línea vertical que cruce la primera.", explanation: "TRIM necesita dos objetos que se corten. Sin nada contra qué cortar, el comando no hace nada." },
      { title: "Iniciar el comando TRIM", instruction: "Escribe TR y pulsa Enter.", explanation: "En modo Rápido, todo objeto visible ya actúa como borde de corte. La línea de comandos pide qué segmento eliminar." },
      { title: "Haz clic en los segmentos a eliminar", instruction: "Haz clic en la parte de la línea horizontal que sobresale por la línea vertical. Repite en el otro lado.", explanation: "Cada clic elimina el segmento entre los bordes más cercanos. El resto de la geometría se queda." },
      { title: "Terminar el comando", instruction: "Pulsa Enter o Esc.", explanation: "TRIM sigue activo para que puedas seguir haciendo clic. Pulsa Enter (o Esc) para terminar." },
      { title: "Cambiar a modo Estándar si lo necesitas", instruction: "Dentro de TRIM, escribe O (moDo), Enter, luego S (Estándar), Enter.", explanation: "El modo Estándar es el flujo clásico: elige bordes primero, Enter y luego clic en segmentos. Útil con muchos objetos superpuestos." },
    ],
    commonMistakes: [
      { mistake: "En modo Estándar, pulsar Enter una sola vez y no obtener resultado.", fix: "Pulsa Enter DOS veces — el segundo Enter selecciona todos los objetos visibles como bordes de corte." },
      { mistake: "Hacer clic en un segmento que no tiene borde que lo cruce.", fix: "Asegúrate de que otro objeto cruce el segmento, o usa EXTEND si querías alargar en vez de recortar." },
      { mistake: "Recortar el lado equivocado.", fix: "Pulsa Ctrl + Z para deshacer solo el último recorte sin salir del comando, y clic en la pieza correcta." },
    ],
    troubleshooting: [
      { problem: "No pasa nada al hacer clic.", cause: "El cursor no está sobre un segmento recortable o no hay borde de corte.", fix: "Pasa el cursor hasta que el segmento se marque en gris, o añade un objeto que lo cruce." },
      { problem: "TRIM eliminó demasiado o una línea entera desapareció.", cause: "No había bordes de corte entre el inicio y el final de la línea.", fix: "Pulsa Ctrl + Z dentro del comando para deshacer y dibuja primero el objeto de corte." },
      { problem: "Estoy en el modo equivocado y quiero el comportamiento clásico.", cause: "AutoCAD recuerda el último modo usado.", fix: "Dentro de TRIM escribe O, Enter, S, Enter para cambiar a Estándar." },
    ],
    practiceExercise: {
      title: "De tres en raya a signo +",
      steps: [
        "Dibuja cuatro LINEs que formen un # (tres en raya).",
        "Ejecuta TRIM (TR, Enter).",
        "Haz clic en cada uno de los ocho sobrantes alrededor del cuadrado central.",
        "Pulsa Enter para terminar.",
      ],
      success: "Solo queda el signo + central — sin sobrantes, sin huecos, sin líneas sueltas.",
    },
    proTips: [
      "Mantén Shift al hacer clic dentro de TRIM para EXTENDER en vez de recortar — un comando, dos comportamientos.",
      "Usa la opción Cerca (escribe F dentro de TRIM) para dibujar una línea que recorte todo lo que cruce en un arrastre.",
      "Usa la opción Captura (escribe C) para seleccionar muchos segmentos a la vez con un rectángulo.",
    ],
    relatedCommands: [
      { what: "Alarga un objeto para que llegue a otro — el inverso de TRIM." },
      { what: "Borra un objeto entero directamente." },
      { what: "Parte un objeto en uno o dos puntos indicados." },
    ],
  },
  "move-copy": {
    learningObjective:
      "Al terminar esta lección podrás reposicionar y duplicar cualquier objeto con precisión usando un punto base enganchado y un desplazamiento escrito.",
    whatItIs:
      "MOVE traslada uno o varios objetos seleccionados desde un punto base a un destino. COPY hace lo mismo pero deja el original y puede repetir varias copias en el mismo comando.",
    whyWhen:
      "Usa MOVE cuando la geometría está en el sitio equivocado. Usa COPY cuando necesites un duplicado idéntico — una segunda ventana, una fila de tornillos, un detalle repetido.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Modificar → botones Mover / Copiar.",
      menu: "Menú Modificar → Mover; Menú Modificar → Copiar.",
      commandLine: "Escribe MOVE o COPY y pulsa Enter.",
      alias: "M para MOVE, CO para COPY.",
    },
    vocab: [
      { term: "Punto base", definition: "El asa por la que 'coges' el objeto al mover o copiar." },
      { term: "Segundo punto / desplazamiento", definition: "Dónde termina el punto base tras el movimiento." },
      { term: "Conjunto de selección", definition: "La colección de objetos que tienes seleccionados." },
    ],
    beforeYouStart: [
      "Ten al menos un objeto dibujado en pantalla.",
      "Activa OSNAP (F3) para que el punto base caiga sobre un endpoint o esquina real.",
      "Pulsa Esc dos veces para limpiar cualquier selección previa antes de empezar.",
    ],
    detailedSteps: [
      { title: "Inicia el comando MOVE", instruction: "Escribe M y pulsa Enter.", explanation: "La línea de comandos dice 'Precise punto base o [Desplazamiento]:'. AutoCAD espera el asa." },
      { title: "Selecciona el objeto que quieres mover", instruction: "Haz clic en el objeto una vez para que muestre los grips azules.", explanation: "Seleccionar primero hace que MOVE use el conjunto actual en vez de pedir uno." },
      { title: "Elige un punto base enganchado", instruction: "Pasa el cursor sobre una esquina o endpoint hasta que aparezca el marcador verde y haz clic.", explanation: "Enganchar a geometría real te da un desplazamiento preciso y repetible — no un ajuste visual." },
      { title: "Especifica el destino", instruction: "Haz clic en la nueva ubicación, o escribe una coordenada relativa como @100,0 y pulsa Enter.", explanation: "Las coordenadas escritas mueven una distancia exacta; los puntos clicados te dejan enganchar a geometría existente." },
      { title: "Duplica con COPY", instruction: "Pulsa Esc, selecciona el objeto otra vez, escribe CO, Enter. Repite los pasos 3 y 4 — COPY sigue pidiendo más destinos hasta que pulses Enter.", explanation: "COPY replica el flujo de MOVE pero sin destruir el original y puede colocar múltiples copias en un mismo comando." },
    ],
    commonMistakes: [
      { mistake: "Elegir un punto vacío al azar como punto base.", fix: "Engancha siempre a una esquina, endpoint, midpoint o centro para que el movimiento sea preciso." },
      { mistake: "Usar MOVE cuando querías conservar el original.", fix: "Pulsa Ctrl + Z y vuelve a ejecutar con COPY (CO)." },
      { mistake: "Pulsar Enter demasiado pronto dentro de COPY.", fix: "Dentro de COPY, Enter termina el comando — sigue haciendo clic en destinos para colocar más copias." },
    ],
    troubleshooting: [
      { problem: "AutoCAD pide 'Selecciona objetos' aunque ya elegí uno.", cause: "La selección se perdió al iniciar el comando.", fix: "Haz clic en el objeto, LUEGO escribe M. O selecciónalo otra vez en el prompt." },
      { problem: "El objeto saltó a una ubicación extraña.", cause: "La entrada dinámica interpretó un clic como coordenada absoluta.", fix: "Escribe @x,y para un desplazamiento relativo, o engancha a un punto conocido." },
    ],
    practiceExercise: {
      title: "Cinco círculos en fila, separados 100",
      steps: [
        "Dibuja un círculo de radio 20.",
        "Escribe CO, Enter. Selecciona el círculo. Pulsa Enter.",
        "Elige su centro como punto base.",
        "Escribe @100,0 Enter, @200,0 Enter, @300,0 Enter, @400,0 Enter.",
        "Pulsa Enter para terminar COPY.",
      ],
      success: "Cinco círculos idénticos forman una fila horizontal perfectamente espaciada.",
    },
    proTips: [
      "Dentro de COPY escribe A (Array) para soltar copias con un espaciado fijo automáticamente.",
      "Mantén Ctrl al arrastrar los grips azules para un movimiento visual rápido sin escribir.",
      "Usa 0,0 como base y una coordenada real como destino para colocar objetos de forma absoluta.",
    ],
    relatedCommands: [
      { what: "Mueve una parte de un objeto manteniendo la conexión con el resto." },
      { what: "Rota los objetos seleccionados alrededor de un punto base." },
      { what: "Refleja una copia a través de una línea." },
    ],
  },
  osnap: {
    learningObjective:
      "Al terminar podrás activar Object Snap, elegir los modos correctos y colocar el cursor sobre geometría exacta de forma consistente.",
    whatItIs:
      "OSNAP (Object Snap) hace que el cursor salte a puntos significativos de la geometría existente — endpoints, midpoints, centros, intersecciones — en vez de a un píxel aproximado.",
    whyWhen:
      "Todo dibujo necesita geometría que realmente conecte. Sin OSNAP, los extremos caen ligeramente desalineados y TRIM, JOIN, HATCH y EXTRUDE fallan más tarde.",
    whereToFind: {
      ribbon: "Barra de estado → icono Object Snap (un cuadrado con un punto).",
      menu: "Clic derecho en el icono Object Snap → Configuración de Object Snap.",
      commandLine: "Escribe OSNAP y pulsa Enter para abrir el diálogo.",
      alias: "F3 activa/desactiva OSNAP.",
    },
    vocab: [
      { term: "Endpoint", definition: "Cualquier extremo de una línea, arco o polilínea." },
      { term: "Midpoint", definition: "El punto medio exacto de un segmento." },
      { term: "Center", definition: "El centro de un círculo, arco o elipse." },
      { term: "Intersection", definition: "El punto donde dos objetos se cruzan." },
      { term: "Marcador", definition: "El glifo de color que aparece bajo el cursor cuando encuentra un snap." },
    ],
    beforeYouStart: [
      "Ten varias líneas y círculos ya dibujados que se corten.",
      "Pulsa F3 una vez y observa el icono de la barra de estado — debe iluminarse en azul cuando OSNAP está activo.",
      "Pulsa F12 para que la entrada dinámica muestre el tooltip de snap junto a la cruceta.",
    ],
    detailedSteps: [
      { title: "Activar OSNAP", instruction: "Pulsa F3. El icono de Object Snap en la barra de estado se pone azul.", explanation: "F3 es el interruptor maestro. Sin él, ningún modo de snap dispara." },
      { title: "Abrir la configuración de snap", instruction: "Clic derecho en el icono Object Snap y elige 'Configuración de Object Snap…'.", explanation: "El diálogo muestra cada modo de snap disponible con una casilla." },
      { title: "Activar los esenciales", instruction: "Marca Endpoint, Midpoint, Center e Intersection. Haz clic en OK.", explanation: "Estos cuatro cubren el 90 % de los snaps y rara vez chocan entre sí." },
      { title: "Pasa el cursor y observa el marcador", instruction: "Inicia cualquier comando (por ejemplo LINE) y pasa el cursor cerca de un endpoint existente. Aparece un cuadrado de color.", explanation: "Cada modo tiene una forma distinta — cuadrado para endpoint, triángulo para midpoint, círculo para centro." },
      { title: "Haz clic para confirmar el snap", instruction: "Haz clic mientras el marcador esté visible. El punto cae exactamente sobre esa geometría.", explanation: "Si haces clic sin marcador, confirmas el píxel del cursor — no el punto enganchado." },
    ],
    commonMistakes: [
      { mistake: "Dibujar sin F3 y luego preguntarte por qué JOIN falla.", fix: "Revisa siempre el icono Object Snap antes de empezar." },
      { mistake: "Activar todos los modos de snap a la vez.", fix: "Demasiados modos se pelean. Deja cuatro: Endpoint, Midpoint, Center, Intersection." },
      { mistake: "Hacer clic antes de que aparezca el marcador.", fix: "Espera al marcador de color. Si no está, no hiciste snap." },
    ],
    troubleshooting: [
      { problem: "No aparecen marcadores.", cause: "OSNAP está desactivado o ningún modo está marcado.", fix: "Pulsa F3 y en la configuración marca al menos Endpoint y Midpoint." },
      { problem: "El marcador aparece en el punto equivocado.", cause: "Varios modos coinciden en geometría densa.", fix: "Pulsa Tab para ciclar entre candidatos cercanos." },
    ],
    practiceExercise: {
      title: "Triángulo enganchado a tres círculos",
      steps: [
        "Dibuja tres círculos en posiciones aleatorias.",
        "Pulsa F3 para confirmar OSNAP activo.",
        "Ejecuta LINE y engancha el primer punto al centro del primer círculo.",
        "Engancha los otros dos puntos a los otros dos centros.",
        "Escribe C, Enter para cerrar el triángulo.",
      ],
      success: "Un triángulo cuyos tres vértices caen exactamente en los tres centros — sin desalineaciones.",
    },
    proTips: [
      "Mantén Shift + clic derecho durante cualquier comando para un menú de snap de un solo uso.",
      "Pulsa Tab al pasar cerca de geometría superpuesta para ciclar entre candidatos.",
      "Activa el rastreo Polar (F10) junto con OSNAP para snaps precisos en ángulos.",
    ],
    relatedCommands: [
      { what: "Abre directamente el diálogo de configuración de snap." },
      { what: "Rastreo de object snap — extiende las alineaciones por la pantalla." },
      { what: "Bloquea el cursor a horizontal o vertical." },
    ],
  },
  layers: {
    learningObjective:
      "Al terminar podrás crear capas con nombre, asignarles color y meter objetos en ellas para que tu dibujo esté organizado y bajo control.",
    whatItIs:
      "Una capa es un contenedor con nombre para la geometría. Cada capa tiene color, tipo de línea, grosor y estado de visibilidad. Todo objeto en AutoCAD pertenece a exactamente una capa.",
    whyWhen:
      "Las capas te dejan mostrar/ocultar categorías enteras de geometría, cambiar su color globalmente o bloquearlas. Sin capas, los dibujos complejos son inmanejables.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Capas → botón Propiedades de capa.",
      menu: "Menú Formato → Capa.",
      commandLine: "Escribe LAYER y pulsa Enter.",
      alias: "LA (y luego Enter).",
    },
    vocab: [
      { term: "Capa", definition: "Un grupo con nombre que controla color, tipo de línea y visibilidad de los objetos que contiene." },
      { term: "Capa actual", definition: "La capa en la que aterrizan los objetos recién dibujados." },
      { term: "Inutilizar (Freeze)", definition: "Ocultar y saltarse una capa por completo — más rápido que desactivarla." },
      { term: "Bloquear (Lock)", definition: "Hace la capa visible pero no editable." },
      { term: "Capa 0", definition: "La capa inicial por defecto. Resérvala para bloques, no para geometría normal." },
    ],
    beforeYouStart: [
      "Abre un dibujo con al menos varios objetos.",
      "Decide qué categorías tienes — muros, puertas, cotas, texto…",
      "Elige un color para cada categoría antes de empezar para que sea consistente.",
    ],
    detailedSteps: [
      { title: "Abrir el Administrador de propiedades de capa", instruction: "Escribe LA y pulsa Enter.", explanation: "Se abre un panel anclado con todas las capas del dibujo." },
      { title: "Crear una nueva capa", instruction: "Haz clic en el icono 'Nueva capa' (estrella amarilla). Escribe un nombre como Muros y pulsa Enter.", explanation: "La capa nueva hereda las propiedades por defecto — luego cambias color y tipo de línea." },
      { title: "Asignar un color", instruction: "Haz clic en el cuadro de color junto a Muros. Elige blanco. Haz clic en OK.", explanation: "El color es cómo separas visualmente las capas en pantalla y al plotear." },
      { title: "Repite para más capas", instruction: "Crea Puertas (cian) y Cotas (rojo) del mismo modo.", explanation: "Unas pocas capas bien nombradas superan a decenas de vagas." },
      { title: "Asignar un objeto a una capa", instruction: "Cierra el panel. Haz clic en un muro. En el desplegable de Capa de la pestaña Inicio, elige Muros.", explanation: "El objeto adopta el color, tipo de línea y visibilidad de esa capa." },
      { title: "Establece la capa actual", instruction: "Con nada seleccionado, elige Muros en el desplegable. La geometría nueva caerá en Muros.", explanation: "Establece siempre la capa actual ANTES de dibujar — corregirlo después es tedioso." },
    ],
    commonMistakes: [
      { mistake: "Dibujar todo en la capa 0.", fix: "Establece primero una capa actual con significado, o mueve los objetos a una después." },
      { mistake: "Nombrar capas Capa1, Capa2…", fix: "Usa nombres de categoría — Muros, Puertas, Sombreado, Texto — tu yo futuro te lo agradecerá." },
      { mistake: "Aplicar colores 'porobjeto' que ignoran la capa.", fix: "Deja el color como PorCapa para que cambiar el color de la capa actualice todo junto." },
    ],
    troubleshooting: [
      { problem: "Veo una capa pero no puedo editarla.", cause: "La capa está bloqueada.", fix: "Haz clic en el icono del candado junto a la capa en Propiedades de capa." },
      { problem: "Asigné una capa pero el color no cambió.", cause: "El color del objeto está anulado directamente, no PorCapa.", fix: "Selecciona el objeto, abre Propiedades (Ctrl + 1) y pon Color = PorCapa." },
    ],
    practiceExercise: {
      title: "Limpieza en tres capas",
      steps: [
        "Abre un dibujo o dibuja tres categorías de objetos en la capa 0.",
        "Crea Muros (blanco), Puertas (cian), Cotas (rojo).",
        "Selecciona cada objeto y asígnalo a la capa correcta.",
        "Apaga Puertas — solo deben verse muros y cotas.",
      ],
      success: "Cada objeto vive en una capa con nombre, y activar/desactivar una capa oculta o muestra solo esa categoría.",
    },
    proTips: [
      "Escribe LAYISO y elige un objeto para aislar al instante solo su capa.",
      "Usa LAYMCH para copiar la capa de un objeto a otro haciendo clic.",
      "Bloquea las capas de fondo (por ejemplo, un xref) para que se vean pero no puedan moverse por accidente.",
    ],
    relatedCommands: [
      { what: "Aísla la capa del objeto elegido — oculta las demás." },
      { what: "Mueve objetos a la capa de otro objeto elegido." },
      { what: "Apaga la capa del objeto elegido." },
    ],
  },
  "dim-text": {
    learningObjective:
      "Al terminar podrás acotar una línea medida y añadir una etiqueta de texto legible en un dibujo.",
    whatItIs:
      "DIM crea objetos de cota que muestran automáticamente la distancia medida entre dos puntos. TEXT coloca una línea única de texto en una altura y ubicación elegidas.",
    whyWhen:
      "La geometría por sí sola no es un plano — fabricantes, constructores y revisores necesitan números y etiquetas. DIM y TEXT convierten un boceto en un documento comunicable.",
    whereToFind: {
      ribbon: "Pestaña Anotar → panel Cotas → botón Cota; panel Anotación → botón Texto.",
      menu: "Menú Cotas → Cota; Menú Dibujo → Texto → Una línea.",
      commandLine: "Escribe DIM o TEXT y pulsa Enter.",
      alias: "DIM para cota, TEXT para texto de una línea.",
    },
    vocab: [
      { term: "Estilo de cota", definition: "Un paquete guardado con tamaño de flechas, altura de texto y unidades que usa DIM." },
      { term: "Línea de extensión", definition: "Las dos líneas cortas que conectan la geometría con la línea de cota." },
      { term: "Altura de texto", definition: "Cuánto miden las letras en unidades de dibujo." },
      { term: "Escala de anotación", definition: "Un multiplicador que mantiene la anotación legible a diferentes escalas de trazado." },
    ],
    beforeYouStart: [
      "Abre un dibujo con al menos una línea o rectángulo para acotar.",
      "Confirma que OSNAP está activo para que las cotas cojan los endpoints reales.",
      "Crea o establece una capa llamada Cotas para los objetos de cota.",
    ],
    detailedSteps: [
      { title: "Inicia el comando DIM", instruction: "Escribe DIM y pulsa Enter.", explanation: "DIM es la cota inteligente — detecta si estás midiendo longitud, ángulo o radio." },
      { title: "Elige el primer endpoint", instruction: "Engancha a un extremo de la línea que quieras medir y haz clic.", explanation: "OSNAP garantiza que la cota se ancle a la esquina exacta." },
      { title: "Elige el segundo endpoint", instruction: "Engancha al otro extremo y haz clic.", explanation: "AutoCAD muestra una vista previa de la cota siguiendo el cursor." },
      { title: "Coloca la línea de cota", instruction: "Aleja el cursor de la geometría y haz clic para fijar la posición de la línea de cota.", explanation: "La distancia a la geometría controla la legibilidad. Mantenla consistente en todo el plano." },
      { title: "Añade una etiqueta de texto de una línea", instruction: "Escribe TEXT, Enter. Haz clic en una ubicación. Escribe 10 y Enter para la altura. Escribe tu etiqueta y Enter dos veces.", explanation: "La altura va en unidades de dibujo — 10 mm en un layout 1:1 es adecuado para una A3." },
    ],
    commonMistakes: [
      { mistake: "Poner una altura de texto demasiado pequeña.", fix: "El texto pequeño desaparece al plotear. Empieza en 5–10 y ajusta según la escala." },
      { mistake: "Acotar con clics 'a ojo' en vez de endpoints enganchados.", fix: "Activa OSNAP para que la cota lea la longitud real de la geometría." },
      { mistake: "Poner cotas en la misma capa que la geometría.", fix: "Usa una capa Cotas para poder ocultar o inutilizar todas las cotas de un clic." },
    ],
    troubleshooting: [
      { problem: "DIM muestra el número equivocado.", cause: "Enganchaste a un punto que no era el endpoint real.", fix: "Deshaz, activa Endpoint y vuelve a elegir." },
      { problem: "El texto sale enorme o invisible.", cause: "Altura de texto inadecuada para la escala.", fix: "Selecciona el texto, abre Propiedades (Ctrl + 1) y ajusta Altura." },
    ],
    practiceExercise: {
      title: "Acota un rectángulo 100×200",
      steps: [
        "Dibuja un rectángulo 100×200 con REC.",
        "Ejecuta DIM y acota los cuatro lados.",
        "Ejecuta TEXT, altura 10, etiqueta 'Placa A'.",
      ],
      success: "Cada lado del rectángulo tiene una cota y una etiqueta clara al lado.",
    },
    proTips: [
      "Escribe D para abrir el Administrador de estilos de cota y afinar flechas, altura y unidades para todo el dibujo.",
      "Usa Escala de anotación para que el texto crezca al plotear a distintas escalas.",
      "Agrupa cotas en una capa dedicada para poder inutilizarlas al plotear si hace falta.",
    ],
    relatedCommands: [
      { what: "Cota lineal explícita entre dos endpoints." },
      { what: "Texto multilínea con formato en un cuadro." },
      { what: "Editar cualquier texto existente." },
    ],
  },
  hatch: {
    learningObjective:
      "Al terminar podrás usar HATCH para rellenar una región cerrada con un patrón de tu elección.",
    whatItIs:
      "HATCH añade un patrón repetitivo dentro de un contorno cerrado. AutoCAD detecta el contorno cuando haces clic dentro de él.",
    whyWhen:
      "Usa HATCH para representar materiales (hormigón, acero), sombreados de secciones o rellenos decorativos.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Dibujo → botón Sombreado.",
      menu: "Menú Dibujo → Sombreado.",
      commandLine: "Escribe HATCH y pulsa Enter.",
      alias: "H (y luego Enter).",
    },
    vocab: [
      { term: "Patrón", definition: "La textura del sombreado (ANSI31, SOLID, DOTS…)." },
      { term: "Contorno", definition: "La forma cerrada que contiene el sombreado." },
      { term: "Escala", definition: "Multiplicador que agranda o encoge el patrón." },
      { term: "Ángulo", definition: "Rotación del patrón en grados." },
    ],
    beforeYouStart: [
      "Ten al menos un contorno cerrado dibujado (rectángulo, círculo o polilínea cerrada).",
      "Piensa qué patrón quieres — ANSI31 es un buen punto de partida.",
    ],
    detailedSteps: [
      { title: "Inicia el comando HATCH", instruction: "Escribe H y pulsa Enter.", explanation: "Aparece la pestaña contextual Sombreado con opciones de patrón y escala." },
      { title: "Elige un patrón", instruction: "En el panel Patrón, elige ANSI31.", explanation: "ANSI31 es el diagonal clásico para muchos materiales." },
      { title: "Establece la escala y el ángulo", instruction: "Haz clic dentro de la forma cerrada que quieras rellenar.", explanation: "AutoCAD detecta el contorno automáticamente y muestra una vista previa." },
      { title: "Haz clic dentro de la región cerrada", instruction: "Pulsa Enter para cerrar el comando.", explanation: "El sombreado queda como un solo objeto asociado al contorno." },
      { title: "Finaliza el comando" },
    ],
    commonMistakes: [
      { mistake: "Intentar sombrear un contorno abierto.", fix: "Cierra los huecos con TRIM/EXTEND o convierte a polilínea cerrada con JOIN." },
      { mistake: "Escala mal ajustada — el patrón se ve como un cuadrado sólido o invisible.", fix: "Ajusta la escala hasta que el patrón sea legible." },
    ],
    troubleshooting: [
      { problem: "AutoCAD dice 'Contorno cerrado no válido'.", cause: "Hay huecos en el contorno.", fix: "Usa OSNAP y JOIN para cerrar el contorno." },
      { problem: "El patrón sale al revés (sólido negro).", cause: "Escala demasiado pequeña.", fix: "Aumenta la escala de sombreado a 10 o 50." },
    ],
    practiceExercise: {
      title: "Rectángulo sombreado",
      steps: [
        "Dibuja un rectángulo con REC.",
        "Ejecuta H, elige ANSI31.",
        "Haz clic dentro del rectángulo.",
        "Pulsa Enter.",
      ],
      success: "El rectángulo queda relleno con líneas diagonales.",
    },
    proTips: [
      "Cambia el ángulo del sombreado en la propia pestaña para distinguir materiales.",
      "Usa Sombreado asociativo para que el patrón se actualice si mueves el contorno.",
    ],
    relatedCommands: [
      { what: "Rellena una región con color sólido." },
      { what: "Recortar un sombreado existente." },
    ],
  },
  blocks: {
    learningObjective:
      "Al terminar podrás definir un BLOCK a partir de geometría y reutilizarlo insertándolo múltiples veces.",
    whatItIs:
      "Un BLOCK es una agrupación con nombre que AutoCAD trata como un solo objeto. Puedes insertar copias que comparten la misma definición.",
    whyWhen:
      "Usa BLOCKs para elementos que se repiten (sillas, tornillos, ventanas). Editar la definición actualiza todas las inserciones.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Bloque → Crear bloque.",
      menu: "Menú Dibujo → Bloque → Definir.",
      commandLine: "Escribe BLOCK y pulsa Enter.",
      alias: "B para definir, I para insertar.",
    },
    vocab: [
      { term: "Definición de bloque", definition: "La 'plantilla' interna con la geometría del bloque." },
      { term: "Referencia de bloque", definition: "Cada inserción visible del bloque en el dibujo." },
      { term: "Punto base", definition: "El punto por el que AutoCAD inserta el bloque." },
    ],
    beforeYouStart: [
      "Ten geometría dibujada que quieras convertir en bloque.",
      "Decide un punto base útil (una esquina o el centro)." ,
    ],
    detailedSteps: [
      { title: "Selecciona los objetos para agrupar", instruction: "Escribe B y pulsa Enter.", explanation: "Se abre el diálogo Definición de bloque." },
      { title: "Inicia el comando BLOCK", instruction: "Escribe un nombre descriptivo como 'Silla'.", explanation: "Los nombres claros hacen fácil localizarlo al insertar." },
      { title: "Nombra el bloque", instruction: "Haz clic en 'Especificar punto' y engancha a una esquina útil.", explanation: "Ese punto será el punto de inserción cada vez que uses el bloque." },
      { title: "Establece el punto base", instruction: "Haz clic en 'Seleccionar objetos', elige la geometría y pulsa Enter.", explanation: "Los objetos se convierten en la definición del bloque." },
      { title: "Confirma y convierte", instruction: "Escribe I, Enter. Elige el bloque y haz clic donde quieras insertarlo.", explanation: "Cada inserción es una referencia; editar la definición actualiza todas." },
      { title: "Inserta el bloque en otro lugar" },
    ],
    commonMistakes: [
      { mistake: "Olvidar el punto base — el bloque se inserta descentrado.", fix: "Elige siempre un punto base significativo antes de crear el bloque." },
      { mistake: "Bloques anidados con el mismo nombre.", fix: "Usa nombres únicos para evitar conflictos." },
    ],
    troubleshooting: [
      { problem: "El bloque no aparece en Insertar.", cause: "No se guardó la definición.", fix: "Vuelve a ejecutar BLOCK y confirma con OK." },
      { problem: "Al insertar sale gigante o minúsculo.", cause: "Escala de inserción incorrecta.", fix: "Establece la escala X=Y=Z=1 en el diálogo de inserción." },
    ],
    practiceExercise: {
      title: "Silla alrededor de una mesa",
      steps: [
        "Dibuja una silla con LINE y CIRCLE.",
        "Ejecuta B, nómbrala 'Silla', elige un punto base y selecciona la geometría.",
        "Inserta la silla 4 veces alrededor de un rectángulo (mesa).",
      ],
      success: "Cuatro sillas idénticas rodean la mesa; editar la definición cambia todas a la vez.",
    },
    proTips: [
      "Usa BEDIT para editar la definición de un bloque en su propio contexto.",
      "Los bloques dinámicos permiten parámetros (estiramiento, rotación) sin duplicar definiciones.",
    ],
    relatedCommands: [
      { what: "Inserta una referencia de bloque en el dibujo." },
      { what: "Rompe una referencia de bloque en su geometría." },
      { what: "Edita la definición de un bloque." },
    ],
  },
  join: {
    learningObjective:
      "Al terminar podrás unir varios segmentos conectados en una sola polilínea con JOIN.",
    whatItIs:
      "JOIN combina objetos alineados y conectados (líneas, arcos, polilíneas) en un único objeto.",
    whyWhen:
      "Usa JOIN antes de EXTRUDE, HATCH o OFFSET para tratar un contorno como una sola entidad.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Modificar → botón Unir.",
      menu: "Menú Modificar → Unir.",
      commandLine: "Escribe JOIN y pulsa Enter.",
      alias: "J (y luego Enter).",
    },
    vocab: [
      { term: "Endpoint compartido", definition: "El punto donde los extremos de dos objetos coinciden exactamente." },
      { term: "Polilínea", definition: "Objeto único formado por segmentos y arcos conectados." },
      { term: "Colinealidad", definition: "Dos líneas alineadas en la misma dirección." },
    ],
    beforeYouStart: [
      "Ten varios segmentos conectados por sus extremos.",
      "Activa OSNAP (F3) para asegurar que los endpoints se tocan exactamente.",
    ],
    detailedSteps: [
      { title: "Inicia JOIN", instruction: "Escribe J y pulsa Enter.", explanation: "AutoCAD pide seleccionar objetos." },
      { title: "Selecciona el primer segmento", instruction: "Haz clic en todos los segmentos que quieras unir.", explanation: "Pueden ser líneas, arcos o polilíneas siempre que compartan endpoints." },
      { title: "Selecciona los segmentos restantes", instruction: "Pulsa Enter para ejecutar la unión.", explanation: "AutoCAD muestra cuántos objetos se unieron y en qué." },
      { title: "Verifica el resultado" },
    ],
    commonMistakes: [
      { mistake: "JOIN dice '0 unidos' porque los extremos no se tocan.", fix: "Usa OSNAP y ajusta los endpoints antes de reintentar." },
      { mistake: "Intentar unir objetos no colineales que no conectan.", fix: "Verifica que los objetos comparten un punto exacto." },
    ],
    troubleshooting: [
      { problem: "'0 items joined' aunque parece que se tocan.", cause: "Hay una separación mínima invisible.", fix: "Selecciona uno y muévelo con OSNAP Endpoint al otro." },
      { problem: "Se une pero como polilínea abierta.", cause: "El circuito no está cerrado en algún punto.", fix: "Cierra el último tramo antes de unir." },
    ],
    practiceExercise: {
      title: "Cuadrado con JOIN",
      steps: [
        "Dibuja cuatro líneas que formen un cuadrado (con OSNAP).",
        "Ejecuta JOIN y selecciona las cuatro.",
        "Pulsa Enter y confirma que resulta una sola polilínea cerrada.",
      ],
      success: "Un solo objeto polilínea al hacer clic en cualquier lado.",
    },
    proTips: [
      "Usa PEDIT si necesitas más control (por ejemplo, unir con tolerancia).",
      "Convierte líneas colineales pequeñas en una sola polilínea limpia antes de EXTRUDE.",
    ],
    relatedCommands: [
      { what: "Editar propiedades avanzadas de polilíneas." },
      { what: "Rompe una polilínea en sus segmentos." },
    ],
  },
  extrude: {
    learningObjective:
      "Al terminar podrás usar EXTRUDE para convertir una polilínea cerrada 2D en un sólido 3D.",
    whatItIs:
      "EXTRUDE toma una región o polilínea cerrada y la 'empuja' perpendicularmente para crear un sólido 3D con la altura que indiques.",
    whyWhen:
      "Es el punto de entrada al modelado 3D — muros extruidos desde el plano, piezas mecánicas desde su perfil, etc.",
    whereToFind: {
      ribbon: "Espacio Modelado 3D → pestaña Inicio → panel Modelado → botón Extrusión.",
      menu: "Menú Dibujar → Modelado → Extrusión.",
      commandLine: "Escribe EXTRUDE y pulsa Enter.",
      alias: "EXT (y luego Enter).",
    },
    vocab: [
      { term: "Perfil", definition: "La forma 2D cerrada que se va a extruir." },
      { term: "Altura", definition: "Distancia perpendicular al plano del perfil que se aplica al empuje." },
      { term: "Modelado 3D", definition: "El espacio de trabajo con herramientas 3D activadas." },
      { term: "Vista Conceptual", definition: "Modo de sombreado que muestra los sólidos con color y bordes." },
    ],
    beforeYouStart: [
      "Cambia al espacio Modelado 3D.",
      "Dibuja una polilínea cerrada o un círculo.",
      "Verifica con LIST que sea 'CLOSED'.",
    ],
    detailedSteps: [
      { title: "Cambia al espacio Modelado 3D", instruction: "En la esquina inferior derecha, elige 'Modelado 3D'.", explanation: "Activa las herramientas y vista adecuadas para 3D." },
      { title: "Dibuja un perfil cerrado", instruction: "Escribe EXT y pulsa Enter.", explanation: "AutoCAD pide seleccionar objetos." },
      { title: "Inicia el comando EXTRUDE", instruction: "Haz clic en la polilínea cerrada y pulsa Enter.", explanation: "Debe ser una forma cerrada para que EXTRUDE funcione." },
      { title: "Selecciona el perfil", instruction: "Escribe 50 y pulsa Enter.", explanation: "Se crea un sólido de 50 unidades de altura." },
      { title: "Introduce la altura", instruction: "Escribe VS, Enter, C, Enter.", explanation: "Verás el sólido sombreado con bordes visibles." },
      { title: "Cambia el estilo visual a Conceptual" },
    ],
    commonMistakes: [
      { mistake: "EXTRUDE en una polilínea abierta.", fix: "Cierra el contorno con JOIN o dibuja con la opción C." },
      { mistake: "Extruir en el espacio 2D y no ver el resultado.", fix: "Cambia a Modelado 3D y ejecuta ZOOM EXTENTS." },
    ],
    troubleshooting: [
      { problem: "AutoCAD dice 'Objeto no válido para extrusión'.", cause: "Es un contorno abierto.", fix: "Ejecuta JOIN para cerrar y reintenta." },
      { problem: "El sólido se ve plano.", cause: "Estás en vista superior 2D.", fix: "Cambia a vista SW isométrica y a Vista Conceptual." },
    ],
    practiceExercise: {
      title: "Hexágono extruido",
      steps: [
        "Dibuja un hexágono con POLYGON.",
        "Cambia a Modelado 3D.",
        "Ejecuta EXT, selecciona el hexágono, altura 100.",
        "Cambia a Vista Conceptual con VS → C.",
      ],
      success: "Un prisma hexagonal sólido de 100 unidades de altura, visible en vista sombreada.",
    },
    proTips: [
      "Usa la opción Dirección para extruir a lo largo de una línea guía en vez de perpendicular.",
      "Usa PRESSPULL para empujar/tirar caras sin usar EXTRUDE.",
    ],
    relatedCommands: [
      { what: "Girar un perfil alrededor de un eje para crear un sólido de revolución." },
      { what: "Barrer un perfil a lo largo de una ruta." },
      { what: "Empujar o tirar de caras existentes." },
    ],
  },
  "polyline-rect": {
    learningObjective:
      "Al terminar podrás dibujar geometría conectada como una sola polilínea usando las opciones Arco, Cerrar y Ancho.",
    whatItIs:
      "PLINE es como LINE pero mantiene los segmentos unidos como un solo objeto. También permite añadir arcos y variar el ancho.",
    whyWhen:
      "Usa PLINE cuando quieras una forma cerrada o continua que trataras como un solo objeto para HATCH, OFFSET o EXTRUDE.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Dibujo → botón Polilínea.",
      menu: "Menú Dibujo → Polilínea.",
      commandLine: "Escribe PLINE y pulsa Enter.",
      alias: "PL (y luego Enter).",
    },
    vocab: [
      { term: "Segmento", definition: "Cada tramo recto o arco de la polilínea." },
      { term: "Cerrar (C)", definition: "Opción que une el último punto con el primero." },
      { term: "Arco (A)", definition: "Cambia el modo para dibujar arcos dentro de la misma polilínea." },
      { term: "Ancho (W)", definition: "Cambia el grosor de los siguientes segmentos." },
    ],
    beforeYouStart: [
      "Empieza un dibujo limpio.",
      "Activa OSNAP si vas a enganchar a geometría existente.",
    ],
    detailedSteps: [
      { title: "Inicia PLINE", instruction: "Escribe PL y pulsa Enter.", explanation: "AutoCAD pide el primer punto." },
      { title: "Haz clic en el punto inicial", instruction: "Haz clic en varios puntos para dibujar segmentos.", explanation: "Cada clic añade un segmento conectado al anterior." },
      { title: "Dibuja segmentos rectos", instruction: "Escribe A y pulsa Enter, luego dibuja un arco.", explanation: "El modo Arco añade tramos curvos manteniendo la polilínea." },
      { title: "Añade un segmento curvo con la opción Arco", instruction: "Escribe C y pulsa Enter para cerrar de vuelta al inicio.", explanation: "La polilínea se convierte en cerrada — lista para HATCH o EXTRUDE." },
      { title: "Cierra la polilínea" },
    ],
    commonMistakes: [
      { mistake: "Usar LINE en vez de PLINE cuando necesitas una sola forma.", fix: "Reemplaza con PLINE desde el principio." },
      { mistake: "Olvidar cambiar de vuelta a modo línea después de un arco.", fix: "Escribe L dentro de PLINE para volver a segmentos rectos." },
    ],
    troubleshooting: [
      { problem: "No puedo cerrar con C.", cause: "Solo hay dos puntos, se necesita al menos tres.", fix: "Añade un punto más antes de cerrar." },
      { problem: "El ancho no cambia lo que veo.", cause: "El zoom está muy alejado.", fix: "Haz ZOOM EXTENTS o aumenta el ancho." },
    ],
    practiceExercise: {
      title: "Forma en L",
      steps: [
        "Ejecuta PL. Haz clic para trazar 5 tramos que formen una L.",
        "Escribe C, Enter para cerrar.",
      ],
      success: "Una polilínea cerrada en forma de L, seleccionable como un solo objeto.",
    },
    proTips: [
      "Usa PEDIT para editar polilíneas existentes o convertir líneas en polilínea.",
      "Combina tramos rectos y arcos para siluetas complejas en un solo comando.",
    ],
    relatedCommands: [
      { what: "Editar propiedades de polilíneas existentes." },
      { what: "Convertir polilíneas 2D en spline suavizada." },
    ],
  },
  "offset-mirror": {
    learningObjective:
      "Al terminar podrás usar OFFSET para crear copias paralelas y MIRROR para crear copias reflejadas.",
    whatItIs:
      "OFFSET crea una copia paralela de un objeto a una distancia dada. MIRROR crea una copia reflejada a través de un eje.",
    whyWhen:
      "OFFSET es útil para muros con grosor, contornos concéntricos y desplazamientos precisos. MIRROR es ideal para simetrías (mitad de un dibujo).",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Modificar → botones Desplazamiento / Simetría.",
      menu: "Menú Modificar → Desplazar / Simetría.",
      commandLine: "Escribe OFFSET o MIRROR y pulsa Enter.",
      alias: "O para OFFSET, MI para MIRROR.",
    },
    vocab: [
      { term: "Distancia de desplazamiento", definition: "La separación entre el original y la copia paralela." },
      { term: "Lado de desplazamiento", definition: "Hacia dónde se genera la copia (dentro o fuera)." },
      { term: "Eje de simetría", definition: "La línea imaginaria a través de la cual se refleja el objeto." },
    ],
    beforeYouStart: [
      "Ten un objeto dibujado (línea, círculo o polilínea).",
      "Decide la distancia de OFFSET o el eje de MIRROR antes de empezar.",
    ],
    detailedSteps: [
      { title: "Inicia OFFSET", instruction: "Escribe O, Enter, y escribe una distancia (por ejemplo 10).", explanation: "AutoCAD pide seleccionar el objeto a desplazar." },
      { title: "Escribe la distancia de OFFSET", instruction: "Haz clic en el objeto y luego haz clic hacia el lado deseado.", explanation: "Se crea la copia paralela; el comando sigue activo para más desplazamientos." },
      { title: "Selecciona el objeto para hacer OFFSET", instruction: "Pulsa Enter para terminar.", explanation: "Sales del comando." },
      { title: "Haz clic en el lado", instruction: "Escribe MI y pulsa Enter.", explanation: "AutoCAD pide seleccionar objetos." },
      { title: "Inicia MIRROR", instruction: "Selecciona los objetos, Enter, haz clic en dos puntos que definan el eje.", explanation: "AutoCAD pregunta si borrar el original — normalmente responde N." },
      { title: "Define la línea de simetría" },
    ],
    commonMistakes: [
      { mistake: "Olvidar definir la distancia antes de seleccionar en OFFSET.", fix: "Escribe primero la distancia, luego selecciona." },
      { mistake: "Elegir un eje de simetría mal alineado en MIRROR.", fix: "Usa OSNAP para enganchar el eje a endpoints existentes." },
    ],
    troubleshooting: [
      { problem: "OFFSET no genera copia.", cause: "Distancia demasiado grande o pequeña.", fix: "Comprueba la distancia y el lado del clic." },
      { problem: "MIRROR pregunta 'borrar objetos de origen' y borra el original.", cause: "Respondiste 'Y'.", fix: "Deshaz con Ctrl + Z y responde 'N'." },
    ],
    practiceExercise: {
      title: "Media mariposa reflejada",
      steps: [
        "Dibuja la mitad de una mariposa con POLYLINE.",
        "Ejecuta MIRROR, selecciónala, define el eje central vertical.",
        "Responde 'N' para conservar el original.",
      ],
      success: "Una mariposa simétrica completa formada por la mitad original y su reflejo.",
    },
    proTips: [
      "Usa OFFSET con la opción M (Múltiple) para varias copias paralelas seguidas.",
      "Combina MIRROR con COPY para crear patrones simétricos rápidos.",
    ],
    relatedCommands: [
      { what: "Rotar objetos alrededor de un punto." },
      { what: "Escalar objetos manteniendo proporciones." },
    ],
  },
  "fillet-chamfer": {
    learningObjective:
      "Al terminar podrás redondear esquinas con FILLET y biselarlas con CHAMFER usando radios y distancias exactos.",
    whatItIs:
      "FILLET sustituye una esquina afilada por un arco tangente de radio dado. CHAMFER sustituye la esquina por un segmento recto con distancias definidas.",
    whyWhen:
      "Usa FILLET para transiciones suaves (piezas mecánicas, elementos decorativos). Usa CHAMFER para biseles funcionales o estéticos.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Modificar → botones Empalme / Chaflán.",
      menu: "Menú Modificar → Empalme / Chaflán.",
      commandLine: "Escribe FILLET o CHAMFER y pulsa Enter.",
      alias: "F para FILLET, CHA para CHAMFER.",
    },
    vocab: [
      { term: "Radio", definition: "Radio del arco que sustituirá la esquina en FILLET." },
      { term: "Distancia", definition: "Longitud del corte en cada lado para CHAMFER." },
      { term: "Esquina", definition: "El punto donde dos segmentos se encuentran." },
    ],
    beforeYouStart: [
      "Ten dos líneas o segmentos que se corten (o casi).",
      "Piensa el radio o distancia que quieres antes de empezar.",
    ],
    detailedSteps: [
      { title: "Inicia FILLET", instruction: "Escribe F y pulsa Enter.", explanation: "AutoCAD pide seleccionar el primer objeto o cambiar opciones." },
      { title: "Define el radio", instruction: "Escribe R, Enter, y luego el radio (por ejemplo 15). Enter.", explanation: "El radio queda guardado para el siguiente empalme." },
      { title: "Haz clic en dos líneas", instruction: "Haz clic en las dos líneas que forman la esquina.", explanation: "AutoCAD sustituye la esquina por un arco tangente de ese radio." },
      { title: "Repite con CHAMFER", instruction: "Escribe CHA, Enter, define distancias con D, y elige dos líneas.", explanation: "En lugar de un arco, se crea un segmento recto biselado." },
      { title: "Establece las distancias" },
      { title: "Selecciona las dos líneas para el chaflán" },
    ],
    commonMistakes: [
      { mistake: "Poner radio 0 sin querer — la esquina queda en pico.", fix: "Comprueba el radio con R antes de hacer clic." },
      { mistake: "Aplicar FILLET a líneas paralelas — no hace nada.", fix: "FILLET necesita líneas que se cortan o se pueden extender para cortarse." },
    ],
    troubleshooting: [
      { problem: "El arco sale demasiado grande y come parte de las líneas.", cause: "El radio es mayor que la longitud disponible.", fix: "Reduce el radio o alarga las líneas." },
      { problem: "CHAMFER produce un resultado inesperado.", cause: "Las distancias no están definidas.", fix: "Dentro de CHAMFER, D, Enter, y define ambas distancias." },
    ],
    practiceExercise: {
      title: "Rectángulo con esquinas redondeadas",
      steps: [
        "Dibuja un rectángulo con REC.",
        "Ejecuta F, define radio 15.",
        "Aplica FILLET a las 4 esquinas.",
      ],
      success: "Un rectángulo con las 4 esquinas redondeadas al mismo radio.",
    },
    proTips: [
      "Dentro de FILLET, escribe P para aplicar el empalme a todos los vértices de una polilínea en un solo paso.",
      "CHAMFER con distancias diferentes en cada lado crea biseles asimétricos.",
    ],
    relatedCommands: [
      { what: "Recortar objetos hasta un borde." },
      { what: "Alargar objetos hasta un borde." },
    ],
  },
  "array-review": {
    learningObjective:
      "Al terminar podrás usar ARRAY para copiar objetos en patrones rectangulares, polares o de camino, y repasar los estilos de cota.",
    whatItIs:
      "ARRAY crea múltiples copias de un objeto en un patrón regular: rectangular, polar (circular) o siguiendo una ruta.",
    whyWhen:
      "Úsalo para elementos repetitivos (tornillos, muebles, pilares) con espaciado uniforme, en lugar de copiar uno a uno.",
    whereToFind: {
      ribbon: "Pestaña Inicio → panel Modificar → menú Matriz (Rectangular / Polar / de Camino).",
      menu: "Menú Modificar → Matriz.",
      commandLine: "Escribe ARRAY y pulsa Enter.",
      alias: "AR (y luego Enter).",
    },
    vocab: [
      { term: "Filas", definition: "Número de repeticiones en dirección vertical (rectangular)." },
      { term: "Columnas", definition: "Número de repeticiones en dirección horizontal (rectangular)." },
      { term: "Centro polar", definition: "El punto alrededor del cual giran las copias en un array polar." },
      { term: "Ruta", definition: "La curva a lo largo de la cual se colocan las copias en un array de camino." },
    ],
    beforeYouStart: [
      "Ten un objeto de origen dibujado.",
      "Decide el tipo de patrón y las cantidades antes de empezar.",
    ],
    detailedSteps: [
      { title: "Inicia ARRAY", instruction: "Escribe AR y pulsa Enter.", explanation: "AutoCAD pide seleccionar los objetos." },
      { title: "Selecciona el objeto", instruction: "Haz clic en el objeto y pulsa Enter.", explanation: "AutoCAD pregunta qué tipo de matriz quieres." },
      { title: "Elige un tipo de matriz", instruction: "Escribe R (Rectangular) o PO (Polar) y pulsa Enter.", explanation: "Cada tipo tiene sus parámetros específicos." },
      { title: "Revisa Rectangular, Ruta y Polar", instruction: "Define filas, columnas y espaciado en la cinta contextual.", explanation: "La vista previa se actualiza en tiempo real." },
      { title: "Ajusta el conteo y el espaciado", instruction: "Haz clic fuera o pulsa Enter para cerrar la cinta.", explanation: "El array queda creado, editable con seleccionarlo." },
      { title: "Finaliza la matriz" },
      { title: "Agrega y revisa las cotas" },
    ],
    commonMistakes: [
      { mistake: "Espaciado negativo — las copias se solapan.", fix: "Usa valores positivos o verifica la dirección." },
      { mistake: "Confundir array polar con rectangular.", fix: "Elige PO para giros alrededor de un punto; R para filas y columnas." },
    ],
    troubleshooting: [
      { problem: "El array no se ve completo.", cause: "Espaciado o número muy alto.", fix: "Reduce parámetros y haz ZOOM EXTENTS." },
      { problem: "No puedo editar el array.", cause: "Está asociado — necesita seleccionarse.", fix: "Selecciona el array y usa los controles en la cinta contextual." },
    ],
    practiceExercise: {
      title: "Array polar de 8 círculos",
      steps: [
        "Dibuja un círculo pequeño.",
        "Ejecuta AR, selecciónalo, elige PO.",
        "Elige un centro, define 8 elementos y ángulo total 360°.",
      ],
      success: "Ocho círculos idénticos distribuidos uniformemente alrededor del centro.",
    },
    proTips: [
      "Los arrays son asociativos: editar el original actualiza todas las copias.",
      "Usa DIMSTYLE (D) para revisar y ajustar el estilo de cota antes de plotear.",
    ],
    relatedCommands: [
      { what: "Copiar objetos uno a uno." },
      { what: "Editar el estilo de cota." },
    ],
  },
};

export const memberLessonQuizzesEs: Record<string, QuizEs[]> = {
  rectangle: [
    { q: "REC pide dos entradas, ¿cuáles?", choices: ["Centro y radio", "Dos esquinas opuestas", "Tres esquinas", "Solo una longitud"], explanation: "RECTANG se define con dos esquinas diagonalmente opuestas." },
    { q: "¿Cómo se comporta el resultado de REC?", choices: ["Cuatro líneas separadas", "Una sola polilínea cerrada", "Una línea auxiliar infinita", "Un bloque"], explanation: "RECTANG produce una sola polilínea cerrada — útil para HATCH, FILLET y OFFSET." },
    { q: "Dentro de REC, ¿qué opción te deja escribir largo y ancho por separado?", choices: ["A (Área)", "D (Dimensiones)", "R (Rotación)", "F (Empalme)"], explanation: "La opción Dimensiones pide largo y ancho en vez de la segunda esquina." },
  ],
  trim: [
    { q: "En modo Estándar, ¿cuántas veces pulsas Enter para seleccionar 'todos' como bordes?", choices: ["Una", "Dos", "Tres", "Mantén Shift+Enter"], explanation: "En TRIM Estándar, escribe TR y pulsa Enter dos veces — el segundo Enter selecciona todo lo visible como bordes." },
    { q: "En modo Rápido (por defecto en AutoCAD moderno), ¿qué actúa como borde de corte?", choices: ["Nada — debes elegir bordes", "Solo objetos en la capa actual", "Todo objeto visible", "Solo objetos bloqueados"], explanation: "El modo Rápido trata todo objeto visible como borde automáticamente — solo haces clic en lo que eliminar." },
    { q: "Mantener Shift al hacer clic dentro de TRIM hace ¿qué?", choices: ["Borra el objeto entero", "Cambia a EXTEND para ese clic", "Cancela el comando", "Selecciona una capa"], explanation: "Shift + clic dentro de TRIM extiende en vez de recortar, sin cambiar de comando." },
  ],
  "move-copy": [
    { q: "¿Cuál es el alias de teclado para COPY?", choices: ["C", "CO", "CP", "MV"], explanation: "CO es el alias estándar para COPY. C está reservado para CIRCLE." },
    { q: "¿Por qué elegir un punto base enganchado?", choices: ["Para poder borrar el objeto", "Para que el movimiento sea preciso y repetible", "Para cambiar su color", "Para inutilizarlo"], explanation: "Elegir una esquina/endpoint como base da un desplazamiento determinista y repetible." },
  ],
  osnap: [
    { q: "¿Qué tecla de función activa/desactiva OSNAP?", choices: ["F1", "F3", "F7", "F11"], explanation: "F3 activa el snap. F11 activa el rastreo de object snap." },
    { q: "Dibujar sin OSNAP suele causar ¿qué problema?", choices: ["Zoom lento", "Geometría que en realidad no conecta", "Capas bloqueadas", "Objetos ocultos"], explanation: "Sin snap, los endpoints caen ligeramente desalineados — lo que rompe TRIM, JOIN y EXTRUDE." },
  ],
  layers: [
    { q: "¿Qué comando abre las Propiedades de capa?", choices: ["L", "LA", "LP", "LAY"], explanation: "LA es el alias de LAYER, que abre el Administrador de propiedades de capa." },
    { q: "¿Cuál es el propósito principal de las capas?", choices: ["Acelerar el guardado", "Organizar y controlar objetos", "Redondear esquinas", "Cambiar unidades"], explanation: "Las capas agrupan geometría relacionada para colorearla, inutilizarla o bloquearla en conjunto." },
  ],
  "dim-text": [
    { q: "¿Qué espera DIM que hagas clic?", choices: ["Una capa", "Dos endpoints entre los que medir", "Un color", "Un patrón"], explanation: "DIM mide la distancia entre dos puntos elegidos." },
    { q: "¿Por qué aumentar la altura del texto?", choices: ["Zoom más rápido", "Para que siga siendo legible al alejar", "Para guardar el archivo", "Para permitir sombreado"], explanation: "La escala de trazado importa — el texto pequeño desaparece en el papel." },
  ],
  hatch: [
    { q: "HATCH necesita que la región objetivo esté…", choices: ["Abierta", "Cerrada", "En la capa 0", "En 3D"], explanation: "Los patrones solo rellenan un contorno cerrado. Cierra los huecos primero." },
    { q: "¿Dónde haces clic tras elegir un patrón?", choices: ["Un borde del contorno", "Dentro de la región cerrada", "Fuera de la región", "En cualquier sitio"], explanation: "Haz clic dentro del área cerrada — HATCH detecta el contorno alrededor de tu clic." },
  ],
  blocks: [
    { q: "¿Qué comando crea un bloque?", choices: ["B", "BL", "BLK", "BC"], explanation: "B (BLOCK) abre el diálogo de Definición de bloque." },
    { q: "¿Para qué sirve el punto base?", choices: ["Asignación de capa", "Alineación de inserción", "Color", "Modo de snap"], explanation: "El punto base es el asa que AutoCAD usa cada vez que insertas el bloque." },
  ],
  join: [
    { q: "JOIN falla con '0 unidos'. ¿Causa más probable?", choices: ["Capa equivocada", "Los endpoints no se tocan", "El bloque está bloqueado", "Sombreado"], explanation: "Los segmentos deben compartir un endpoint exacto. Ajústalos primero con OSNAP." },
    { q: "Tras un JOIN exitoso, el resultado es…", choices: ["Un bloque", "Una sola polilínea", "Un sombreado", "Una cota"], explanation: "Las líneas colineales unidas se convierten en una sola polilínea editable como una." },
  ],
  extrude: [
    { q: "EXTRUDE solo funciona con ¿qué tipo de forma?", choices: ["Abierta", "Cerrada", "Sombreada", "Acotada"], explanation: "Necesitas una región 2D cerrada (polilínea, círculo, región) antes de que EXTRUDE funcione." },
    { q: "¿Qué espacio de trabajo permite ver sólidos 3D fácilmente?", choices: ["Dibujo y anotación", "Modelado 3D", "AutoCAD clásico", "Conjunto de planos"], explanation: "Cambia a Modelado 3D para tener la cinta, el ViewCube y el sombreado conceptual disponibles." },
  ],
  "polyline-rect": [
    { q: "Dentro de PL, ¿qué opción cierra la polilínea hasta el inicio?", choices: ["E", "C", "X", "L"], explanation: "Escribe C dentro de PL para cerrar la polilínea." },
    { q: "REC pide…", choices: ["Tres esquinas", "Dos esquinas opuestas", "Un radio", "Solo una longitud"], explanation: "El rectángulo se define con dos esquinas diagonalmente opuestas." },
  ],
  "offset-mirror": [
    { q: "¿Qué escribes primero dentro de OFFSET?", choices: ["Una capa", "Una distancia", "Un patrón", "Un radio"], explanation: "OFFSET pide la distancia de desplazamiento antes de seleccionar el objeto." },
    { q: "MIRROR necesita ¿qué entrada?", choices: ["Un radio", "Dos puntos (eje de simetría)", "Un ángulo", "Una escala"], explanation: "Dos puntos elegidos definen el eje sobre el que se refleja la geometría." },
  ],
  "fillet-chamfer": [
    { q: "¿Qué hace FILLET?", choices: ["Añade texto", "Redondea una esquina con un radio", "Une capas", "Refleja objetos"], explanation: "FILLET sustituye una esquina afilada por un arco tangente de un radio dado." },
    { q: "Si el radio de FILLET es 0, la esquina queda…", choices: ["Como un círculo perfecto", "Una esquina afilada de 90°", "Sombreada", "Borrada"], explanation: "Radio 0 esencialmente TRIM/EXTEND las dos líneas hasta una esquina limpia." },
  ],
  "array-review": [
    { q: "ARRAY admite ¿qué patrones?", choices: ["Solo rectangular", "Solo polar", "Rectangular, polar o de camino", "Solo a lo largo de una línea"], explanation: "ARRAY moderno admite copias rectangulares, polares (circulares) y por camino." },
    { q: "¿Qué pasa si el espaciado es negativo en un ARRAY rectangular?", choices: ["Hace espejo", "Las copias se solapan / retroceden", "Borra el origen", "Nada"], explanation: "El espaciado negativo invierte la dirección: las copias crecen hacia el origen y se solapan." },
  ],
};

// Keeps the type import used even when a block above is empty.
export type _MemberRich = RichLesson;
