# Test touch controls in a web game

[Français · SKILL.md](SKILL.md) · Answer in the language of the request.

Start with the gesture that causes trouble. Identify the starting screen, the expected command, when it should take effect and the state that should follow. Use a test session. Record the build, browser, play area dimensions in CSS pixels, screen orientation and input type. Specify whether you used a touchscreen or emulated touch.

## Follow a gesture through to the game

1. Find the shortest sequence that reproduces the issue. Repeat it with just one possible cause removed, such as the second finger or a screen rotation.
2. If a trace would help, review the [optional script](scripts/gestes.js) and follow the [recording instructions](README.md#record-browser-events). Select the page or frame that receives the gestures. Stop recording when the test ends.
3. Use `pointerId` to follow each contact from `pointerdown` to `pointerup` or `pointercancel`. Browsers can reuse an ID. A pointer can lose capture on a normal release or while the finger is still on the screen. Check which control owns the gesture at that point.
4. Count the commands accepted by the game separately, using an existing log or a breakpoint in the action handler. Breakpoints alter timing, so use them only to follow execution. If you cannot inspect the handler or its log, describe the visible changes and mark the command count as unknown.
5. For a one-time action, compare the number of confirmations with the game rule. For continuous input, check when it starts and stops and what value it has on return. Distinguish the last direction requested from the character's momentum.

## Choose a follow-up test

| Symptom | Sequence to try | What to check |
| --- | --- | --- |
| A menu opens and closes again. | Tap once. Repeat, holding your finger down until the menu appears. | Identify which screen receives each confirmation. Check whether the release or click activates a control on the new screen. |
| The character starts walking again after a pause. | Hold a direction with one finger, open the menu with the other, lift the first finger in the menu and resume. | Before touching the screen again, check which pointer owns the joystick, the current direction and any automatic movement destination. |
| Scrolling a list triggers an action. | Start a swipe on one button and end it over another. Compare with a short tap. | Check scrolling, cancellations and the number of accepted actions. Inspect where pointer capture and `touch-action` apply. |
| The target changes when the view changes. | Approach the same target before and after rotating or zooming. Interrupt the trip with the joystick. | Compare the current canvas bounds, the projected point on the ground and which target remains in range on arrival. Check that an interrupted trip cannot trigger a delayed interaction. |
| An input stays active after an interruption. | Hide and reopen the tab while pressing a control. Repeat with a rotation, then with a loss of focus. | Track how active contacts end, which commands remain queued and what the first fresh gesture does. Test each interruption separately. |

On a small screen, measure the space left for controls when banners and temporary messages appear. Try scrolling to the last control. If the game accepts multiple input types, switch to the mouse, then try the keyboard both with and without navigating by Tab first.

## Report a reproducible finding

List the gestures in order, the expected result, the observed result, how many attempts reproduced it and the shortest trace that illustrates the problem. Separate observations, the suspected cause and the checks still needed. If asked to fix the issue, replay the original sequence and its follow-up test, including the first gesture after resuming.
