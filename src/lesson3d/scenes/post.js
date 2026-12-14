import { makeFlow } from "../flow.js";

const scene = makeFlow({
  "view": {
    "pos": [
      0,
      7,
      15
    ],
    "target": [
      0,
      0.6,
      -1
    ]
  },
  "nodes": {
    "psu": {
      "kind": "box",
      "pos": [
        -8,
        0
      ],
      "label": "PSU",
      "color": 15026253
    },
    "cpu": {
      "kind": "box",
      "pos": [
        -4.8,
        0
      ],
      "label": "CPU",
      "color": 3103743
    },
    "fw": {
      "kind": "box",
      "pos": [
        -1.4,
        0
      ],
      "label": "Firmware\nBIOS/UEFI",
      "color": 16742938
    },
    "ram": {
      "kind": "box",
      "pos": [
        -1.4,
        -3.6
      ],
      "label": "RAM",
      "color": 8227488
    },
    "gpu": {
      "kind": "box",
      "pos": [
        2,
        -3.6
      ],
      "label": "Kartu grafis",
      "color": 8227488
    },
    "ssd": {
      "kind": "box",
      "pos": [
        2,
        0
      ],
      "label": "Penyimpanan\n(bootloader)",
      "color": 8227488
    },
    "os": {
      "kind": "box",
      "pos": [
        6.2,
        0
      ],
      "label": "Sistem operasi",
      "color": 1681780
    }
  },
  "links": [
    [
      "psu",
      "cpu"
    ],
    [
      "cpu",
      "fw"
    ],
    [
      "fw",
      "ram"
    ],
    [
      "fw",
      "gpu"
    ],
    [
      "fw",
      "ssd"
    ],
    [
      "ssd",
      "os"
    ]
  ],
  "steps": [
    {
      "show": [
        "psu",
        "cpu",
        "fw"
      ],
      "packets": [
        {
          "path": [
            "psu",
            "cpu"
          ],
          "color": 15909376,
          "label": "daya",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "psu",
        "cpu",
        "fw"
      ],
      "packets": [
        {
          "path": [
            "cpu",
            "fw"
          ],
          "color": 3103743,
          "label": "kode awal",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "psu",
        "cpu",
        "fw",
        "ram",
        "gpu"
      ],
      "notes": {
        "fw": "POST berjalan"
      },
      "packets": [
        {
          "path": [
            "fw",
            "ram"
          ],
          "color": 3103743,
          "label": "cek memori",
          "speed": 0.2,
          "phase": 0
        },
        {
          "path": [
            "fw",
            "gpu"
          ],
          "color": 3103743,
          "label": "inisialisasi",
          "speed": 0.2,
          "phase": 0.5
        }
      ]
    },
    {
      "show": [
        "psu",
        "cpu",
        "fw",
        "ram",
        "gpu"
      ],
      "notes": {
        "ram": "tidak terdeteksi",
        "fw": "bip berulang"
      },
      "colors": {
        "ram": 15026253
      }
    },
    {
      "show": [
        "cpu",
        "fw",
        "ssd"
      ],
      "packets": [
        {
          "path": [
            "fw",
            "ssd"
          ],
          "color": 16742938,
          "label": "cari bootloader",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "fw",
        "ssd",
        "os"
      ],
      "packets": [
        {
          "path": [
            "ssd",
            "os"
          ],
          "color": 1681780,
          "label": "kernel OS",
          "speed": 0.2
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
