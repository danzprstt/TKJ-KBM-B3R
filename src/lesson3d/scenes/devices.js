import { makeFlow } from "../flow.js";

const scene = makeFlow({
  "view": {
    "pos": [
      0,
      7,
      13
    ],
    "target": [
      0,
      0.6,
      0.5
    ]
  },
  "nodes": {
    "hub": {
      "kind": "switch",
      "pos": [
        0,
        0
      ],
      "label": "Hub"
    },
    "hp1": {
      "kind": "pc",
      "pos": [
        -5,
        3
      ],
      "label": "PC 1"
    },
    "hp2": {
      "kind": "pc",
      "pos": [
        0,
        3.6
      ],
      "label": "PC 2"
    },
    "hp3": {
      "kind": "pc",
      "pos": [
        5,
        3
      ],
      "label": "PC 3"
    },
    "sw": {
      "kind": "switch",
      "pos": [
        0,
        0
      ],
      "label": "Switch"
    },
    "sp1": {
      "kind": "pc",
      "pos": [
        -5,
        3
      ],
      "label": "PC 1"
    },
    "sp2": {
      "kind": "pc",
      "pos": [
        0,
        3.6
      ],
      "label": "PC 2"
    },
    "sp3": {
      "kind": "pc",
      "pos": [
        5,
        3
      ],
      "label": "PC 3"
    },
    "swa": {
      "kind": "switch",
      "pos": [
        -4.6,
        0
      ],
      "label": "Switch A"
    },
    "a1": {
      "kind": "pc",
      "pos": [
        -7,
        3
      ],
      "label": "PC A1"
    },
    "a2": {
      "kind": "pc",
      "pos": [
        -3,
        3
      ],
      "label": "PC A2"
    },
    "rt": {
      "kind": "router",
      "pos": [
        0,
        0
      ],
      "label": "Router"
    },
    "swb": {
      "kind": "switch",
      "pos": [
        4.6,
        0
      ],
      "label": "Switch B"
    },
    "b1": {
      "kind": "pc",
      "pos": [
        3,
        3
      ],
      "label": "PC B1"
    },
    "b2": {
      "kind": "pc",
      "pos": [
        7,
        3
      ],
      "label": "PC B2"
    },
    "lap": {
      "kind": "pc",
      "pos": [
        -8,
        0
      ],
      "label": "Laptop Wi-Fi"
    },
    "ap": {
      "kind": "box",
      "pos": [
        -4.4,
        0
      ],
      "label": "Access Point",
      "color": 16742938,
      "size": [
        1.6,
        0.6,
        1.0
      ]
    },
    "rt2": {
      "kind": "router",
      "pos": [
        -0.6,
        0
      ],
      "label": "Router"
    },
    "mod": {
      "kind": "box",
      "pos": [
        3,
        0
      ],
      "label": "Modem",
      "color": 8227488,
      "size": [
        1.6,
        0.6,
        1.0
      ]
    },
    "isp": {
      "kind": "cloud",
      "pos": [
        7.2,
        0
      ],
      "label": "ISP"
    }
  },
  "links": [
    [
      "hub",
      "hp1"
    ],
    [
      "hub",
      "hp2"
    ],
    [
      "hub",
      "hp3"
    ],
    [
      "sw",
      "sp1"
    ],
    [
      "sw",
      "sp2"
    ],
    [
      "sw",
      "sp3"
    ],
    [
      "swa",
      "a1"
    ],
    [
      "swa",
      "a2"
    ],
    [
      "swa",
      "rt"
    ],
    [
      "rt",
      "swb"
    ],
    [
      "swb",
      "b1"
    ],
    [
      "swb",
      "b2"
    ],
    [
      "lap",
      "ap"
    ],
    [
      "ap",
      "rt2"
    ],
    [
      "rt2",
      "mod"
    ],
    [
      "mod",
      "isp"
    ]
  ],
  "steps": [
    {
      "show": [
        "hub",
        "hp1",
        "hp2",
        "hp3"
      ],
      "packets": [
        {
          "path": [
            "hp1",
            "hub",
            "hp2"
          ],
          "color": 16742938,
          "label": "untuk PC 2",
          "speed": 0.2,
          "phase": 0
        },
        {
          "path": [
            "hp1",
            "hub",
            "hp3"
          ],
          "color": 8227488,
          "label": "ikut diterima",
          "speed": 0.2,
          "phase": 0
        }
      ]
    },
    {
      "show": [
        "sw",
        "sp1",
        "sp2",
        "sp3"
      ],
      "notes": {
        "sw": "tabel MAC"
      },
      "packets": [
        {
          "path": [
            "sp1",
            "sw",
            "sp3"
          ],
          "color": 16742938,
          "label": "untuk PC 3",
          "speed": 0.2,
          "phase": 0
        }
      ]
    },
    {
      "show": [
        "swa",
        "a1",
        "a2",
        "rt",
        "swb",
        "b1",
        "b2"
      ],
      "notes": {
        "rt": "antar-jaringan (IP)"
      },
      "packets": [
        {
          "path": [
            "a1",
            "swa",
            "rt",
            "swb",
            "b1"
          ],
          "color": 3103743,
          "label": "paket IP",
          "speed": 0.15
        }
      ]
    },
    {
      "show": [
        "lap",
        "ap",
        "rt2",
        "mod",
        "isp"
      ],
      "packets": [
        {
          "path": [
            "lap",
            "ap",
            "rt2",
            "mod",
            "isp"
          ],
          "color": 3103743,
          "label": "data",
          "speed": 0.14
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
