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
      0.6,
      -0.6
    ]
  },
  "nodes": {
    "cli": {
      "kind": "pc",
      "pos": [
        -6.5,
        0
      ],
      "label": "Klien"
    },
    "srv": {
      "kind": "server",
      "pos": [
        6.5,
        0
      ],
      "label": "Server (sshd)"
    },
    "kpriv": {
      "kind": "box",
      "pos": [
        -6.5,
        -3.6
      ],
      "label": "Kunci privat\n(tetap di klien)",
      "color": 16742938
    },
    "kpub": {
      "kind": "box",
      "pos": [
        6.5,
        -3.6
      ],
      "label": "Kunci publik\n(authorized_keys)",
      "color": 1681780
    },
    "kh": {
      "kind": "box",
      "pos": [
        -2.4,
        -3.6
      ],
      "label": "known_hosts",
      "color": 8227488
    }
  },
  "links": [
    [
      "cli",
      "srv"
    ]
  ],
  "steps": [
    {
      "show": [
        "cli",
        "srv"
      ],
      "notes": {
        "srv": "sshd :22"
      },
      "packets": [
        {
          "path": [
            "cli",
            "srv"
          ],
          "color": 3103743,
          "label": "ssh budi@server",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "cli",
        "srv",
        "kh"
      ],
      "notes": {
        "cli": "cocokkan fingerprint"
      },
      "packets": [
        {
          "path": [
            "srv",
            "cli",
            "kh"
          ],
          "color": 16742938,
          "label": "kunci host",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "cli",
        "srv",
        "kpriv",
        "kpub"
      ],
      "notes": {
        "srv": "cocok: masuk"
      },
      "packets": [
        {
          "path": [
            "kpriv",
            "cli",
            "srv",
            "kpub"
          ],
          "color": 1681780,
          "label": "bukti kunci",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "cli",
        "srv"
      ],
      "packets": [
        {
          "path": [
            "cli",
            "srv"
          ],
          "color": 1681780,
          "label": "perintah",
          "speed": 0.2,
          "phase": 0
        },
        {
          "path": [
            "srv",
            "cli"
          ],
          "color": 1681780,
          "label": "hasil",
          "speed": 0.2,
          "phase": 0.5
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
