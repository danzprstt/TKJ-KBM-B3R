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
      -0.5
    ]
  },
  "nodes": {
    "ssd": {
      "kind": "box",
      "pos": [
        -7.5,
        0
      ],
      "label": "Penyimpanan\n(SSD/HDD)",
      "color": 8227488
    },
    "ram": {
      "kind": "box",
      "pos": [
        -3.7,
        0
      ],
      "label": "RAM",
      "color": 16742938
    },
    "cpu": {
      "kind": "box",
      "pos": [
        0,
        0
      ],
      "label": "CPU",
      "color": 3103743
    },
    "gpu": {
      "kind": "box",
      "pos": [
        3.7,
        0
      ],
      "label": "GPU",
      "color": 1681780
    },
    "mon": {
      "kind": "box",
      "pos": [
        7.5,
        0
      ],
      "label": "Monitor",
      "color": 15068405
    },
    "psu": {
      "kind": "box",
      "pos": [
        0,
        -4
      ],
      "label": "PSU",
      "color": 15026253
    }
  },
  "links": [
    [
      "ssd",
      "ram"
    ],
    [
      "ram",
      "cpu"
    ],
    [
      "cpu",
      "gpu"
    ],
    [
      "gpu",
      "mon"
    ],
    [
      "psu",
      "ssd"
    ],
    [
      "psu",
      "ram"
    ],
    [
      "psu",
      "cpu"
    ],
    [
      "psu",
      "gpu"
    ]
  ],
  "steps": [
    {
      "show": [
        "ssd",
        "ram",
        "cpu",
        "gpu",
        "mon"
      ],
      "notes": {
        "ssd": "menyimpan permanen",
        "ram": "memori kerja",
        "cpu": "mengeksekusi",
        "gpu": "mengolah gambar"
      }
    },
    {
      "show": [
        "ssd",
        "ram",
        "cpu",
        "gpu",
        "mon"
      ],
      "packets": [
        {
          "path": [
            "ssd",
            "ram"
          ],
          "color": 3103743,
          "label": "program",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "ssd",
        "ram",
        "cpu",
        "gpu",
        "mon"
      ],
      "packets": [
        {
          "path": [
            "ram",
            "cpu"
          ],
          "color": 3103743,
          "label": "instruksi",
          "speed": 0.2,
          "phase": 0
        },
        {
          "path": [
            "cpu",
            "ram"
          ],
          "color": 16742938,
          "label": "hasil",
          "speed": 0.2,
          "phase": 0.5
        }
      ]
    },
    {
      "show": [
        "ssd",
        "ram",
        "cpu",
        "gpu",
        "mon"
      ],
      "packets": [
        {
          "path": [
            "cpu",
            "gpu",
            "mon"
          ],
          "color": 1681780,
          "label": "gambar",
          "speed": 0.2
        }
      ]
    },
    {
      "notes": {
        "psu": "AC menjadi DC"
      },
      "packets": [
        {
          "path": [
            "psu",
            "cpu"
          ],
          "color": 15909376,
          "label": "daya",
          "speed": 0.2,
          "phase": 0
        },
        {
          "path": [
            "psu",
            "ram"
          ],
          "color": 15909376,
          "label": "daya",
          "speed": 0.2,
          "phase": 0.3
        },
        {
          "path": [
            "psu",
            "gpu"
          ],
          "color": 15909376,
          "label": "daya",
          "speed": 0.2,
          "phase": 0.6
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
