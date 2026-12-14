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
      0
    ]
  },
  "nodes": {
    "c": {
      "kind": "box",
      "pos": [
        -6,
        0
      ],
      "label": "Confidentiality\n(kerahasiaan)",
      "color": 3103743,
      "size": [
        3,
        0.9,
        1.4
      ]
    },
    "i": {
      "kind": "box",
      "pos": [
        0,
        0
      ],
      "label": "Integrity\n(integritas)",
      "color": 16742938,
      "size": [
        3,
        0.9,
        1.4
      ]
    },
    "a": {
      "kind": "box",
      "pos": [
        6,
        0
      ],
      "label": "Availability\n(ketersediaan)",
      "color": 1681780,
      "size": [
        3,
        0.9,
        1.4
      ]
    },
    "srv": {
      "kind": "server",
      "pos": [
        0,
        -4
      ],
      "label": "Server nilai siswa"
    },
    "t1": {
      "kind": "box",
      "pos": [
        -6,
        4
      ],
      "label": "Orang luar membaca nilai",
      "color": 15026253,
      "size": [
        3,
        0.7,
        1.2
      ]
    },
    "t2": {
      "kind": "box",
      "pos": [
        0,
        4
      ],
      "label": "Nilai diubah diam-diam",
      "color": 15026253,
      "size": [
        3,
        0.7,
        1.2
      ]
    },
    "t3": {
      "kind": "box",
      "pos": [
        6,
        4
      ],
      "label": "Server mati saat rapor",
      "color": 15026253,
      "size": [
        3,
        0.7,
        1.2
      ]
    }
  },
  "links": [
    [
      "c",
      "srv"
    ],
    [
      "i",
      "srv"
    ],
    [
      "a",
      "srv"
    ]
  ],
  "steps": [
    {
      "show": [
        "c",
        "i",
        "a",
        "srv"
      ],
      "notes": {
        "c": "enkripsi,\nhak akses",
        "i": "izin berkas,\njejak audit",
        "a": "pembaruan,\npemulihan bencana"
      }
    },
    {
      "show": [
        "c",
        "t1",
        "srv"
      ],
      "packets": [
        {
          "path": [
            "t1",
            "c"
          ],
          "color": 15026253,
          "label": "dibaca?",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "i",
        "t2",
        "srv"
      ],
      "packets": [
        {
          "path": [
            "t2",
            "i"
          ],
          "color": 15026253,
          "label": "ubah nilai?",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "a",
        "t3",
        "srv"
      ],
      "packets": [
        {
          "path": [
            "t3",
            "a"
          ],
          "color": 15026253,
          "label": "mati?",
          "speed": 0.2
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
