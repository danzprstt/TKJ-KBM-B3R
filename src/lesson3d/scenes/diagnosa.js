import { makeFlow } from "../flow.js";

const scene = makeFlow({
  "view": {
    "pos": [
      0,
      6,
      14
    ],
    "target": [
      0,
      0.8,
      0
    ]
  },
  "nodes": {
    "pc": {
      "kind": "pc",
      "pos": [
        -8,
        0
      ],
      "label": "PC kamu"
    },
    "r1": {
      "kind": "router",
      "pos": [
        -4,
        0
      ],
      "label": "R1\n(gateway)"
    },
    "r2": {
      "kind": "router",
      "pos": [
        0,
        0
      ],
      "label": "R2"
    },
    "r3": {
      "kind": "router",
      "pos": [
        4,
        0
      ],
      "label": "R3"
    },
    "srv": {
      "kind": "server",
      "pos": [
        8,
        0
      ],
      "label": "example.com"
    }
  },
  "links": [
    [
      "pc",
      "r1"
    ],
    [
      "r1",
      "r2"
    ],
    [
      "r2",
      "r3"
    ],
    [
      "r3",
      "srv"
    ]
  ],
  "steps": [
    {
      "notes": {
        "pc": "ping example.com"
      },
      "packets": [
        {
          "path": [
            "pc",
            "r1",
            "r2",
            "r3",
            "srv"
          ],
          "color": 3103743,
          "label": "Echo Request",
          "speed": 0.12,
          "phase": 0
        },
        {
          "path": [
            "srv",
            "r3",
            "r2",
            "r1",
            "pc"
          ],
          "color": 1681780,
          "label": "Echo Reply",
          "speed": 0.12,
          "phase": 0.5
        }
      ]
    },
    {
      "notes": {
        "r1": "TTL jadi 0"
      },
      "packets": [
        {
          "path": [
            "pc",
            "r1",
            "pc"
          ],
          "color": 16742938,
          "label": "TTL=1",
          "speed": 0.2
        }
      ]
    },
    {
      "notes": {
        "r2": "TTL jadi 0"
      },
      "packets": [
        {
          "path": [
            "pc",
            "r1",
            "r2",
            "r1",
            "pc"
          ],
          "color": 16742938,
          "label": "TTL=2",
          "speed": 0.16
        }
      ]
    },
    {
      "notes": {
        "r3": "TTL jadi 0"
      },
      "packets": [
        {
          "path": [
            "pc",
            "r1",
            "r2",
            "r3",
            "r2",
            "r1",
            "pc"
          ],
          "color": 16742938,
          "label": "TTL=3",
          "speed": 0.13
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
