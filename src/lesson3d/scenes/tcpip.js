import { makeFlow } from "../flow.js";

const scene = makeFlow({
  "view": {
    "pos": [
      0,
      5,
      13
    ],
    "target": [
      0,
      1.4,
      0
    ]
  },
  "nodes": {
    "a1": {
      "kind": "box",
      "pos": [
        -5.2,
        0,
        2.4
      ],
      "label": "Application",
      "color": 3103743,
      "size": [
        3.4,
        0.62,
        1.2
      ]
    },
    "a2": {
      "kind": "box",
      "pos": [
        -5.2,
        0,
        1.6
      ],
      "label": "Transport",
      "color": 16742938,
      "size": [
        3.4,
        0.62,
        1.2
      ]
    },
    "a3": {
      "kind": "box",
      "pos": [
        -5.2,
        0,
        0.8
      ],
      "label": "Internet",
      "color": 1681780,
      "size": [
        3.4,
        0.62,
        1.2
      ]
    },
    "a4": {
      "kind": "box",
      "pos": [
        -5.2,
        0
      ],
      "label": "Network Access",
      "color": 8227488,
      "size": [
        3.4,
        0.62,
        1.2
      ]
    },
    "b1": {
      "kind": "box",
      "pos": [
        5.2,
        0,
        2.4
      ],
      "label": "Application",
      "color": 3103743,
      "size": [
        3.4,
        0.62,
        1.2
      ]
    },
    "b2": {
      "kind": "box",
      "pos": [
        5.2,
        0,
        1.6
      ],
      "label": "Transport",
      "color": 16742938,
      "size": [
        3.4,
        0.62,
        1.2
      ]
    },
    "b3": {
      "kind": "box",
      "pos": [
        5.2,
        0,
        0.8
      ],
      "label": "Internet",
      "color": 1681780,
      "size": [
        3.4,
        0.62,
        1.2
      ]
    },
    "b4": {
      "kind": "box",
      "pos": [
        5.2,
        0
      ],
      "label": "Network Access",
      "color": 8227488,
      "size": [
        3.4,
        0.62,
        1.2
      ]
    }
  },
  "links": [
    [
      "a1",
      "a2"
    ],
    [
      "a2",
      "a3"
    ],
    [
      "a3",
      "a4"
    ],
    [
      "b1",
      "b2"
    ],
    [
      "b2",
      "b3"
    ],
    [
      "b3",
      "b4"
    ],
    [
      "a4",
      "b4"
    ]
  ],
  "steps": [
    {
      "notes": {
        "a1": "HTTP, DNS, SSH",
        "a2": "TCP atau UDP + port",
        "a3": "alamat IP",
        "a4": "Ethernet/Wi-Fi + MAC"
      }
    },
    {
      "packets": [
        {
          "path": [
            "a1",
            "a2",
            "a3",
            "a4"
          ],
          "color": 3103743,
          "label": "data",
          "speed": 0.18
        }
      ]
    },
    {
      "notes": {
        "a2": "+ header (port)",
        "a3": "+ header (IP)",
        "a4": "+ header (MAC)"
      },
      "packets": [
        {
          "path": [
            "a1",
            "a2",
            "a3",
            "a4"
          ],
          "color": 3103743,
          "label": "data",
          "speed": 0.18
        }
      ]
    },
    {
      "packets": [
        {
          "path": [
            "a4",
            "b4"
          ],
          "color": 16742938,
          "label": "frame",
          "speed": 0.22
        }
      ]
    },
    {
      "notes": {
        "b2": "port 443: server web"
      },
      "packets": [
        {
          "path": [
            "b4",
            "b3",
            "b2",
            "b1"
          ],
          "color": 3103743,
          "label": "data",
          "speed": 0.18
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
