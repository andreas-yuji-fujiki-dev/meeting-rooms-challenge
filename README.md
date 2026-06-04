# Meeting Rooms Challenge

Given a list of meeting intervals `[start, end]`, find the **minimum number of rooms** required to hold all meetings without conflicts.

## Problem

**Input:** An array of intervals where each interval represents a meeting as `[start, end]`.

**Output:** The minimum number of meeting rooms needed.

**Example:**

```
Input:  [[0, 30], [5, 10], [15, 20]]
Output: 2
```

### Rules

- Intervals are **semi-open**: if a meeting ends at time 10, another meeting can start at time 10 in the same room.
- The input array may be **unsorted**.

## Algorithm

The solution uses a two-pointer approach on sorted start and end times:

1. Separate start and end times into two arrays and sort them independently.
2. Walk through each start time — if the current meeting starts before the earliest ongoing meeting ends, a new room is needed; otherwise, a room is reused.

This runs in **O(n log n)** time due to sorting, with **O(n)** space.

## Requirements

- Node.js 14+

## Usage

```bash
node script.js
```

You will be prompted to enter an array in the format `[[start, end], ...]`:

```
informe um array no formato [[start,end], ...]:
[[0,30],[5,10],[15,20]]
Salas necessárias: 2
```

## Input Validation

The program validates that:

- The input is valid JSON.
- The top-level value is an array.
- Each element is a two-item array `[start, end]`.
- Both `start` and `end` are integers.
- `start` is not greater than `end`.
