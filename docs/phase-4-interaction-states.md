# BLS Laptop Service — Phase 4 Interaction State Machine

> **Phase:** 4 — Central Interaction Controller (`useLaptopInteraction`)  
> **Project Root:** `d:\My Project\bls-laptop-service`

---

## 1. Managed Interaction States (`InteractionPhase`)

| State | Meaning | Scroll Override Allowed? | Explode Target | Camera Target |
|---|---|---|---|---|
| `assembled` | Laptop assembled in studio (Scenes 1 & 6 or user assembled) | Yes (in scroll mode) | `0.0` | `full-chassis` |
| `exploded` | Layers cleanly separated (Scene 2 or Explode toggle) | Yes (if from scroll) / Paused (if manual) | `1.0` (or scene factor) | `exploded-overview` |
| `componentSelected` | Active user click on 1 of 8 components (3D or HTML) | **Locked (Paused)** | `0.85` | Component's mapped preset |
| `cameraTransitioning` | Active preset flight in progress (`~0.8s` damp) | **Locked until settled / mode** | Preserved | Target preset |
| `overview` | Scene 5 default interactive overview without single lock | Yes (unless manual) | `0.85` | `exploded-overview` |
| `inspection` | Active inspection mode inside Scene 5 or direct preset inspect | **Locked (Paused)** | `0.48–0.85` | Active preset |
| `resetting` | Transitioning back to default assembled/story state | Re-engages `scroll` | `0.0` | `full-chassis` |

---

## 2. State Transition Rules

```text
[Scroll Mode (activeScene: 0..5)]
   ├── User clicks any of 8 modules (3D or HTML)
   │      ──► controlOwner = "inspection", phase = "componentSelected"
   │          (Scroll updates active story text ONLY; 3D camera & module stay locked)
   ├── User clicks Preset / Explode / Orbit drag
   │      ──► controlOwner = "manual", phase = "cameraTransitioning" -> "inspection" | "exploded"
   │          (Shows subtle "Resume Story" action; scroll won't override camera)
   └── User clicks "Exit Inspection" / "Resume Story" / "Reset"
          ──► selectedModule = null, controlOwner = "scroll", phase = "resetting" -> current scene state
```

### Guardrails Against Conflicting Interactions
- While `controlOwner !== "scroll"`, scrolling past Scenes 2–4 never snaps the user's selected component away or closes their exploded view unexpectedly.
- Scrolling smoothly into Scene 5 (`ComponentInspection`) naturally makes all 8 HTML tabs and 3D meshes interactive without jarring camera jumps.
- Clicking another component while already in `componentSelected` transitions smoothly directly to the new component's camera preset and elevation without resetting back to `assembled` in between.
- Controlled zoom (`enableZoom`) is enabled **only** inside `#anatomy` / manual inspection HUD (or via `+` / `-` zoom buttons / modifier), **never** intercepting normal page wheel scrolling over the sticky Hero canvas!
