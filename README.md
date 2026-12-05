# Countdown Widget for macOS

A desktop countdown widget built for [Übersicht](https://tracesof.net/uebersicht/). Each countdown shows a title, the time left, and a grid with one dot per day. White dots are days you've completed and gray dots are the days still to go.

## Requirements

- macOS
- Übersicht (free), from https://tracesof.net/uebersicht/

## Installation

1. Download Übersicht, drag it into **Applications**, and open it. Its icon appears in the menu bar.
2. Click the Übersicht menu bar icon and choose **Open Widgets Folder**. The folder is at `~/Library/Application Support/Übersicht/widgets`.
3. Drop `countdown.jsx` into that folder. The widget appears on your desktop right away.
4. Optional: to have it show up after every restart, open Übersicht's **Preferences** from the menu bar icon and turn on **Launch Übersicht when I log in**.

The widget sits on the desktop behind your windows, so minimize or move them to see it.

## Setting up your countdowns

Open `countdown.jsx` in TextEdit (or any text editor) and edit the `COUNTDOWNS` list at the top. Save the file and the widget updates instantly.

```js
const COUNTDOWNS = [
  {
    title: "GO Home",
    date: "2026-12-17T13:00",
    color: "navy",
    // start: "2026-09-03",
  },
];
```

| Field   | What it does |
|---------|--------------|
| `title` | The name shown on the card. |
| `date`  | When the countdown ends, written as `YYYY-MM-DDTHH:MM` in 24-hour time and your local time zone. For example, `2026-12-17T13:00` is Dec 17 at 1 PM. |
| `color` | The card color: `navy`, `forest`, `crimson`, `plum`, `ember`, or `graphite`. |
| `start` | Optional. The day the dots start counting from, written as `YYYY-MM-DD`. Leave it commented out (with `//` in front) to start from the day you entered the countdown. |

### Adding more countdowns

Copy a whole `{ ... },` block, paste it below the first one, and change the details. Each countdown gets its own card, stacked vertically.

```js
const COUNTDOWNS = [
  { title: "GO Home", date: "2026-12-17T13:00", color: "navy" },
  { title: "New Year", date: "2027-01-01T00:00", color: "plum" },
];
```

### Moving the widget

Change `POSITION` near the top of the file. The numbers are distances in pixels from the top-left corner of your screen.

```js
const POSITION = { top: 60, left: 40 };
```

## How the dots work

- There is one dot for each day between the start day and the countdown's date. A countdown $12$ days away has $12$ dots.
- Every dot starts gray. Each night at midnight, one more dot turns white, filling in from the top-left like reading a page.
- When you change a countdown's `date` and save, the widget treats that day as the new start and redraws the grid for the new number of days. Changing only the `title` or `color` keeps the existing progress.
- The grid resizes to fit. Short countdowns get one row of larger dots, and longer ones wrap into evenly filled rows of up to $24$ dots. For example, $30$ days becomes $2$ rows of $15$.
- The "time left" text updates every minute. It shows days and hours when the date is more than a day away, then hours and minutes on the last day, then "It's here!" when the time arrives.

## Customizing

These settings near the top of `countdown.jsx` can be changed:

| Setting      | Default | What it controls |
|--------------|---------|------------------|
| `MAX_COLS`   | `24`    | The most dots per row before wrapping to a new row. |
| `MAX_DOT`    | `22`    | The largest dot size in pixels, used for short countdowns. |
| `CARD_WIDTH` | `340`   | The width of each card in pixels. |

To add your own card color, add a line to `THEMES` with a background color (`bg`) and a dot color (`dot`), then use its name in a countdown's `color` field.

## Troubleshooting

**The widget doesn't appear.** Make sure Übersicht is running (its icon is in the menu bar) and that `countdown.jsx` is directly inside the widgets folder, not in a subfolder. Then choose **Refresh All Widgets** from the menu bar icon. If it's still missing, quit Übersicht with ⌘Q and reopen it.

**The widget is blank or shows an error.** A typo in the file is the usual cause. Check that every countdown block has its commas and quotes, and that each one ends with `},`.

**The number of dots looks wrong.** Check that the `date` is correct and that the `start` line still has `//` in front of it, unless you meant to set a start day.

**The date is off by a day.** Write the date with a time, such as `2026-12-17T13:00`. The widget uses your Mac's local time zone.
