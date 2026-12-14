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
      0.6,
      -0.5
    ]
  },
  "nodes": {
    "net": {
      "kind": "cloud",
      "pos": [
        -8,
        0
      ],
      "label": "Penyerang\n(internet)"
    },
    "fw": {
      "kind": "box",
      "pos": [
        -4.6,
        0
      ],
      "label": "Firewall\n(ufw)",
      "color": 16742938
    },
    "ssh": {
      "kind": "box",
      "pos": [
        -1.2,
        0
      ],
      "label": "SSH aman\n(kunci, tanpa root)",
      "color": 3103743,
      "size": [
        2.2,
        0.8,
        1.2
      ]
    },
    "f2b": {
      "kind": "box",
      "pos": [
        2.2,
        0
      ],
      "label": "fail2ban",
      "color": 1681780
    },
    "srv": {
      "kind": "server",
      "pos": [
        6,
        0
      ],
      "label": "Server"
    },
    "upd": {
      "kind": "box",
      "pos": [
        6,
        -3.6
      ],
      "label": "Pembaruan\notomatis",
      "color": 8227488
    },
    "bak": {
      "kind": "box",
      "pos": [
        2.2,
        -3.6
      ],
      "label": "Cadangan",
      "color": 8227488
    }
  },
  "links": [
    [
      "net",
      "fw"
    ],
    [
      "fw",
      "ssh"
    ],
    [
      "ssh",
      "f2b"
    ],
    [
      "f2b",
      "srv"
    ],
    [
      "upd",
      "srv"
    ],
    [
      "bak",
      "srv"
    ]
  ],
  "steps": [
    {
      "show": [
        "net",
        "srv"
      ],
      "packets": [
        {
          "path": [
            "net",
            "srv"
          ],
          "color": 15026253,
          "label": "serangan",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "net",
        "fw",
        "srv"
      ],
      "notes": {
        "fw": "izinkan SSH,\ntolak lainnya"
      },
      "packets": [
        {
          "path": [
            "net",
            "fw"
          ],
          "color": 15026253,
          "label": "port lain: ditolak",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "net",
        "fw",
        "ssh",
        "srv"
      ],
      "notes": {
        "ssh": "PasswordAuthentication no"
      },
      "packets": [
        {
          "path": [
            "net",
            "fw",
            "ssh"
          ],
          "color": 15026253,
          "label": "tebak sandi",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "net",
        "fw",
        "ssh",
        "f2b",
        "srv"
      ],
      "notes": {
        "f2b": "blokir IP\nyang gagal berulang"
      }
    },
    {
      "show": [
        "net",
        "fw",
        "ssh",
        "f2b",
        "srv",
        "upd"
      ],
      "packets": [
        {
          "path": [
            "upd",
            "srv"
          ],
          "color": 1681780,
          "label": "tambalan",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "net",
        "fw",
        "ssh",
        "f2b",
        "srv",
        "upd",
        "bak"
      ],
      "packets": [
        {
          "path": [
            "srv",
            "bak"
          ],
          "color": 1681780,
          "label": "salinan data",
          "speed": 0.2
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
