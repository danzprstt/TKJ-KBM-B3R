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
      -0.6
    ]
  },
  "nodes": {
    "pc": {
      "kind": "pc",
      "pos": [
        -8,
        0
      ],
      "label": "Komputermu"
    },
    "gw": {
      "kind": "router",
      "pos": [
        -3.2,
        0
      ],
      "label": "Gateway"
    },
    "net": {
      "kind": "cloud",
      "pos": [
        2.6,
        0
      ],
      "label": "Internet"
    },
    "dns": {
      "kind": "server",
      "pos": [
        7.4,
        0
      ],
      "label": "Server DNS"
    }
  },
  "links": [
    [
      "pc",
      "gw"
    ],
    [
      "gw",
      "net"
    ],
    [
      "net",
      "dns"
    ]
  ],
  "steps": [
    {
      "show": [
        "pc",
        "gw"
      ],
      "notes": {
        "pc": "kabel / Wi-Fi?"
      }
    },
    {
      "show": [
        "pc",
        "gw"
      ],
      "notes": {
        "pc": "IP, mask, gateway\nbukan 169.254.x.x"
      }
    },
    {
      "show": [
        "pc",
        "gw"
      ],
      "packets": [
        {
          "path": [
            "pc",
            "gw",
            "pc"
          ],
          "color": 3103743,
          "label": "ping gateway",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "pc",
        "gw",
        "net"
      ],
      "packets": [
        {
          "path": [
            "pc",
            "gw",
            "net",
            "gw",
            "pc"
          ],
          "color": 3103743,
          "label": "ping IP",
          "speed": 0.14
        }
      ]
    },
    {
      "show": [
        "pc",
        "gw",
        "net",
        "dns"
      ],
      "packets": [
        {
          "path": [
            "pc",
            "gw",
            "net",
            "dns",
            "net",
            "gw",
            "pc"
          ],
          "color": 16742938,
          "label": "nslookup",
          "speed": 0.11
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
