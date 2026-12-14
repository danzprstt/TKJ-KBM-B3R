import { makeFlow } from "../flow.js";

const scene = makeFlow({
  "view": {
    "pos": [
      0,
      6.5,
      14
    ],
    "target": [
      0,
      0.8,
      0
    ]
  },
  "nodes": {
    "hq": {
      "kind": "router",
      "pos": [
        -7.5,
        0
      ],
      "label": "Kantor pusat"
    },
    "isp": {
      "kind": "cloud",
      "pos": [
        0,
        0
      ],
      "label": "Jaringan ISP"
    },
    "br": {
      "kind": "router",
      "pos": [
        7.5,
        0
      ],
      "label": "Kantor cabang"
    },
    "olt": {
      "kind": "box",
      "pos": [
        -6.5,
        0
      ],
      "label": "OLT\n(operator)",
      "color": 16742938,
      "size": [
        1.8,
        0.9,
        1.2
      ]
    },
    "spl": {
      "kind": "box",
      "pos": [
        -1.5,
        0
      ],
      "label": "Splitter pasif",
      "color": 8227488
    },
    "ont1": {
      "kind": "pc",
      "pos": [
        4,
        3
      ],
      "label": "ONT rumah A"
    },
    "ont2": {
      "kind": "pc",
      "pos": [
        4,
        -3
      ],
      "label": "ONT rumah B"
    },
    "home": {
      "kind": "pc",
      "pos": [
        -7,
        0
      ],
      "label": "Rumah"
    },
    "cg": {
      "kind": "box",
      "pos": [
        -1,
        0
      ],
      "label": "CGNAT operator",
      "color": 16742938,
      "size": [
        2.2,
        0.9,
        1.2
      ]
    },
    "net": {
      "kind": "cloud",
      "pos": [
        6.2,
        0
      ],
      "label": "Internet"
    }
  },
  "links": [
    [
      "hq",
      "isp"
    ],
    [
      "isp",
      "br"
    ],
    [
      "olt",
      "spl"
    ],
    [
      "spl",
      "ont1"
    ],
    [
      "spl",
      "ont2"
    ],
    [
      "home",
      "cg"
    ],
    [
      "cg",
      "net"
    ]
  ],
  "steps": [
    {
      "show": [
        "hq",
        "isp",
        "br"
      ],
      "packets": [
        {
          "path": [
            "hq",
            "isp",
            "br"
          ],
          "color": 3103743,
          "label": "data antarkantor",
          "speed": 0.14
        }
      ]
    },
    {
      "show": [
        "olt",
        "spl",
        "ont1",
        "ont2"
      ],
      "notes": {
        "spl": "1:32"
      },
      "packets": [
        {
          "path": [
            "olt",
            "spl",
            "ont1"
          ],
          "color": 3103743,
          "label": "downstream",
          "speed": 0.16,
          "phase": 0
        },
        {
          "path": [
            "olt",
            "spl",
            "ont2"
          ],
          "color": 3103743,
          "label": "downstream",
          "speed": 0.16,
          "phase": 0.4
        }
      ]
    },
    {
      "show": [
        "hq",
        "isp",
        "br"
      ],
      "notes": {
        "isp": "isi tidak terbaca"
      },
      "packets": [
        {
          "path": [
            "hq",
            "isp",
            "br"
          ],
          "color": 1681780,
          "label": "terenkripsi",
          "speed": 0.14
        }
      ]
    },
    {
      "show": [
        "home",
        "cg",
        "net"
      ],
      "notes": {
        "cg": "banyak pelanggan,\nsatu IP publik"
      },
      "packets": [
        {
          "path": [
            "home",
            "cg",
            "net"
          ],
          "color": 16742938,
          "label": "IP bersama",
          "speed": 0.16
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
