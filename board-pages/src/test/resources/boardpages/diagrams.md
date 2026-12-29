# Diagrams

Which of these a browser draws, under the policy of the published pages. The attribute `data-state` of each figure
says so, in this order.

## Diagram 0

This heading has the anchor `diagram-0`, and must still be here after the first diagram is drawn.

```mermaid
flowchart TD
  subgraph outer["Outer"]
    subgraph inner["Inner"]
      a["first<br/>second"] --> b{"<name> of ünïcode → ✓"}
    end
  end
  b -->|"yes"| c[("store")]
```

## Sequence with notes and blocks

```mermaid
sequenceDiagram
  participant A as Caller
  participant B as Server
  A->>B: ask; then wait
  Note over A,B: a note; with a semicolon
  alt found
    B-->>A: 200
  else gone
    B-->>A: 404
  end
  loop every hour
    A->>B: again #59; and again
  end
```

## State

```mermaid
stateDiagram-v2
  [*] --> Waiting
  Waiting --> Running: start; now
  Running --> [*]
```

## Class

```mermaid
classDiagram
  class Copy {
    +String name
    +send() Result
  }
  Copy <|-- Board
```

## One that cannot be drawn

```mermaid
class Copy {
  +String name
}
```

## One that asks for a weaker sanitiser

```mermaid
%%{init: {"dompurifyConfig": {"FORBID_TAGS": ["b"]}}}%%
flowchart TD
  a["plain <b>bold</b>"] --> b["end"]
```
