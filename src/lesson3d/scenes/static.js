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
      -1.2
    ]
  },
  "nodes": {
    "pa": {
      "kind": "pc",
      "pos": [
        -8,
        0
      ],
      "label": "PC di A\n192.168.10.x"
    },
    "r1": {
      "kind": "router",
      "pos": [
        -3.5,
        0
      ],
      "label": "R1\n10.0.0.1"
    },
    "r2": {
      "kind": "router",
      "pos": [
        1.5,
        0
      ],
      "label": "R2\n10.0.0.2"
    },
    "pb": {
      "kind": "pc",
      "pos": [
        6.2,
        0
      ],
      "label": "PC di B\n192.168.20.x"
    },
    "net": {
      "kind": "cloud",
      "pos": [
        -3.5,
        -4.6
      ],
      "label": "Internet"
    }
  },
  "links": [
    [
      "pa",
      "r1"
    ],
    [
      "r1",
      "r2"
    ],
    [
      "r2",
      "pb"
    ],
    [
      "r1",
      "net"
    ]
  ],
  "steps": [
    {
      "show": [
        "pa",
        "r1",
        "r2",
        "pb"
      ],
      "notes": {
        "r1": "connected:\n192.168.10.0/24\n10.0.0.0/30"
      }
    },
    {
      "show": [
        "pa",
        "r1",
        "r2",
        "pb"
      ],
      "notes": {
        "r1": "192.168.20.0/24\nvia 10.0.0.2"
      },
      "packets": [
        {
          "path": [
            "pa",
            "r1",
            "r2",
            "pb"
          ],
          "color": 3103743,
          "label": "ke 192.168.20.5",
          "speed": 0.15
        }
      ]
    },
    {
      "show": [
        "pa",
        "r1",
        "r2",
        "pb"
      ],
      "notes": {
        "r1": "/24 dipilih,\nbukan 0.0.0.0/0"
      },
      "packets": [
        {
          "path": [
            "pa",
            "r1",
            "r2",
            "pb"
          ],
          "color": 3103743,
          "label": "ke 192.168.20.5",
          "speed": 0.15
        }
      ]
    },
    {
      "show": [
        "pa",
        "r1",
        "net"
      ],
      "notes": {
        "r1": "0.0.0.0/0\nvia ISP"
      },
      "packets": [
        {
          "path": [
            "pa",
            "r1",
            "net"
          ],
          "color": 16742938,
          "label": "ke 203.0.113.10",
          "speed": 0.15
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
