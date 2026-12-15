**English** · [Français](README.fr.md)

# Game Touch QA

Your character starts walking again after you tap Resume. One tap opens a menu and closes it again. How can you tell whether the game acted twice on a single gesture?

The [English guide](GUIDE.en.md) walks you through touch tests for web games. The [console script](scripts/gestes.js) records the order of browser events. You can use either on its own without installing any packages. If you use an agent, give it [SKILL.md](SKILL.md). The active instructions are in French and ask the agent to answer in the language of your request.

## Try a two-finger test

In this example, pausing stops the character. Walking should only resume when the player moves the joystick again. Open the game's log of accepted commands if one is available. Count one start each time the character goes from standing still to walking.

| Gesture | Expected result at this step |
| --- | --- |
| Hold the joystick to the right with one finger. | Walking starts once. |
| Tap Pause with a second finger and lift that finger. | The menu opens once and walking stops. |
| Lift the first finger while the menu is open. | No selection is confirmed. |
| Tap Resume once. | The menu closes once. Walking stays stopped and no gameplay action fires. |
| Wait a moment without touching the screen, then push the joystick again. | The character stays still during the wait and starts walking once when you push. |

If walking resumes too soon, repeat the test and release the joystick **before** opening the menu. If that changes the outcome, check how the game handles the first finger while paused.

## Record browser events

1. Start a test session. If the game runs in an iframe, select that frame in the developer console.
2. Review [scripts/gestes.js](scripts/gestes.js) and run the entire script in the console. The French message `Le nom suiviGestesQA est déjà utilisé. Aucun écouteur ajouté.` means the name is already in use and the script added no listeners. Leave any unfamiliar object in place.
3. Return to the game and repeat the gesture. Switching to developer tools can itself cause the game to lose focus.
4. Read the trace with `lire()` before stopping the recorder.

```js
console.table(window.suiviGestesQA.lire())
```

5. When you're done, run `arreter()` to stop recording, remove the listeners and clear the trace.

```js
window.suiviGestesQA.arreter()
```

Stopping the recorder also removes its temporary property from the window. A copy you already printed may remain in the console. Run the script again to start a fresh test.

### Read a trace

In this sample, `evenement` is the browser event, `pointeur` is the pointer ID and `type` is the input device type.

| ms | evenement | pointeur | type |
| --- | --- | --- | --- |
| 810 | pointerdown | 7 | touch |
| 925 | pointerup | 7 | touch |
| 926 | lostpointercapture | 7 | touch |
| 929 | click | 7 | touch |

A single tap can produce all four rows. If the game log shows two confirmations, check which action handled the release and which handled the click. Without a command log, describe the visible response and leave the count unconfirmed.

## What the recorder captures

- It keeps the latest 128 events in memory. Each `ms` value is the elapsed time since installation, rounded to the nearest millisecond when the listener receives the event.
- It records `pointerdown`, `pointerup`, `pointercancel`, `lostpointercapture` and `click`. The availability of `pointeur` and `type` depends on the browser and event. A keyboard can also generate a click.
- It records window focus loss as `blur`, document visibility as `visibilitychange` and changes to `screen.orientation` as `rotation` where supported. The `visibilite` field reads `masqué` (hidden) or `visible`.
- The listeners are passive. The script collects no coordinates, text, keystrokes, element IDs or URLs. It sends no data and writes no files.

The trace omits finger movement between events and the targets of those events. It cannot measure physical input latency or count commands accepted by the game. Report real-device tests and emulated input separately.

## Test the script

Run the simulated event tests from this directory with Node.js 20 or later.

```sh
node --test tests/gestes.test.mjs
```

The [tests](tests/gestes.test.mjs) cover two simultaneous contacts, interruptions, the 128-row limit, duplicate installation attempts and cleanup after a stop or installation failure. The console script itself runs in the browser without Node.js.

---

**Tikz1070** · [Explore the Astra Atelier pack](https://github.com/Tika1070/astra-atelier)
