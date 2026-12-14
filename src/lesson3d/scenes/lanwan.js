import { makeFlow } from "../flow.js";

const scene = makeFlow({
  "view": {
    "pos": [
      0,
      7,
      14
    ],
    "target": [
      0,
      0.6,
      0.4
    ]
  },
  "nodes": {
    "ph": {
      "kind": "box",
      "pos": [
        -2.4,
        0
      ],
      "label": "Ponsel",
      "color": 3103743,
      "size": [
        0.9,
        1.1,
        0.4
      ]
    },
    "ear": {
      "kind": "box",
      "pos": [
        2.4,
        0
      ],
      "label": "Earphone",
      "color": 16742938,
      "size": [
        0.8,
        0.6,
        0.6
      ]
    },
    "sw": {
      "kind": "switch",
      "pos": [
        0,
        0
      ],
      "label": "Switch LAN"
    },
    "l1": {
      "kind": "pc",
      "pos": [
        -5,
        3
      ],
      "label": "PC"
    },
    "l2": {
      "kind": "pc",
      "pos": [
        0,
        3.8
      ],
      "label": "Printer / PC"
    },
    "l3": {
      "kind": "pc",
      "pos": [
        5,
        3
      ],
      "label": "PC"
    },
    "srv": {
      "kind": "server",
      "pos": [
        0,
        -3.4
      ],
      "label": "Server"
    },
    "m0": {
      "kind": "switch",
      "pos": [
        0,
        0
      ],
      "label": "Pusat kota"
    },
    "m1": {
      "kind": "box",
      "pos": [
        -6,
        3
      ],
      "label": "Kantor dinas A",
      "color": 3103743
    },
    "m2": {
      "kind": "box",
      "pos": [
        6,
        3
      ],
      "label": "Kantor dinas B",
      "color": 1681780
    },
    "m3": {
      "kind": "box",
      "pos": [
        0,
        -3.8
      ],
      "label": "Kantor dinas C",
      "color": 16742938
    },
    "w1": {
      "kind": "box",
      "pos": [
        -7,
        0
      ],
      "label": "LAN Kantor pusat",
      "color": 3103743,
      "size": [
        2.4,
        0.9,
        1.4
      ]
    },
    "net": {
      "kind": "cloud",
      "pos": [
        0,
        0
      ],
      "label": "Internet (WAN)"
    },
    "w2": {
      "kind": "box",
      "pos": [
        7,
        0
      ],
      "label": "LAN Cabang",
      "color": 1681780,
      "size": [
        2.4,
        0.9,
        1.4
      ]
    }
  },
  "links": [
    [
      "ph",
      "ear"
    ],
    [
      "sw",
      "l1"
    ],
    [
      "sw",
      "l2"
    ],
    [
      "sw",
      "l3"
    ],
    [
      "sw",
      "srv"
    ],
    [
      "m0",
      "m1"
    ],
    [
      "m0",
      "m2"
    ],
    [
      "m0",
      "m3"
    ],
    [
      "w1",
      "net"
    ],
    [
      "net",
      "w2"
    ]
  ],
  "steps": [
    {
      "show": [
        "ph",
        "ear"
      ],
      "packets": [
        {
          "path": [
            "ph",
            "ear"
          ],
          "color": 3103743,
          "label": "audio",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "sw",
        "l1",
        "l2",
        "l3",
        "srv"
      ],
      "packets": [
        {
          "path": [
            "l1",
            "sw",
            "srv"
          ],
          "color": 3103743,
          "label": "berkas",
          "speed": 0.18
        }
      ]
    },
    {
      "show": [
        "m0",
        "m1",
        "m2",
        "m3"
      ],
      "packets": [
        {
          "path": [
            "m1",
            "m0",
            "m2"
          ],
          "color": 3103743,
          "label": "data",
          "speed": 0.16
        }
      ]
    },
    {
      "show": [
        "w1",
        "net",
        "w2"
      ],
      "packets": [
        {
          "path": [
            "w1",
            "net",
            "w2"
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
