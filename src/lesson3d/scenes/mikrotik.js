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
        -7.5,
        0
      ],
      "label": "Klien LAN"
    },
    "rt": {
      "kind": "router",
      "pos": [
        -0.5,
        0
      ],
      "label": "MikroTik",
      "scale": 1.5
    },
    "isp": {
      "kind": "cloud",
      "pos": [
        7,
        0
      ],
      "label": "ISP / Internet"
    }
  },
  "links": [
    [
      "pc",
      "rt"
    ],
    [
      "rt",
      "isp"
    ]
  ],
  "steps": [
    {
      "notes": {
        "rt": "ether1 = WAN\nether2 = LAN"
      }
    },
    {
      "notes": {
        "rt": "/ip dhcp-client\nadd interface=ether1"
      },
      "packets": [
        {
          "path": [
            "isp",
            "rt"
          ],
          "color": 3103743,
          "label": "IP dari ISP",
          "speed": 0.2
        }
      ]
    },
    {
      "notes": {
        "rt": "192.168.88.1/24\nDHCP server"
      },
      "packets": [
        {
          "path": [
            "rt",
            "pc"
          ],
          "color": 1681780,
          "label": "IP 192.168.88.x",
          "speed": 0.2
        }
      ]
    },
    {
      "notes": {
        "rt": "srcnat masquerade"
      },
      "packets": [
        {
          "path": [
            "pc",
            "rt",
            "isp"
          ],
          "color": 16742938,
          "label": "keluar internet",
          "speed": 0.14
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
