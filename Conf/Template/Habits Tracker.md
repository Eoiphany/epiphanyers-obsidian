
**Good Habits**
```dataviewjs
const trackerData = {
    year: 2026,
    entries: [],
    heatmapTitle: "☀️ Morning self-discipline",
    colorScheme: {
        paletteName: "default"
    }
}

for(let page of dv.pages('"9-Notes/9-1 Daily Note"').where(p => p.Morning)) {
    trackerData.entries.push({
        date: page.file.name,
        intensity: 1
    })
}

renderHeatmapTracker(this.container, trackerData)
```


```dataviewjs
const trackerData = {
    year: 2026,
    entries: [],
    heatmapTitle: "🏃 Running Tracker",
    colorScheme: {
        paletteName: "default",
        customColors: ["#FF8C00"]
    }
}

for(let page of dv.pages('"9-Notes/9-1 Daily Note"').where(p => p.Running)) {
    trackerData.entries.push({
        date: page.file.name,
        intensity: 1
    })
}

renderHeatmapTracker(this.container, trackerData)
```


```dataviewjs
const trackerData = {
    year: 2026,
    entries: [],
    heatmapTitle: "💪Workout Tracker",
    colorScheme: {
        paletteName: "default",
        customColors: ["#FF8C00"]
    }
}

for(let page of dv.pages('"9-Notes/9-1 Daily Note"').where(p => p.Strength)) {
    trackerData.entries.push({
        date: page.file.name,
        intensity: 1
    })
}

renderHeatmapTracker(this.container, trackerData)
```

```dataviewjs
const trackerData = {
    year: 2026,
    entries: [],
    heatmapTitle: "📖Reading Tracker",
    colorScheme: {
        paletteName: "default",
        customColors: ["#6495ED"]
    }
}

for(let page of dv.pages('"Calendar/Journal/Daily"').where(p => p.reading)) {
    trackerData.entries.push({
        date: page.file.name,
        intensity: 1
    })
}

renderHeatmapTracker(this.container, trackerData)
```