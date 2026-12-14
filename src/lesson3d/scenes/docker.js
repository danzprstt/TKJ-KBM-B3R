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
    "img": {
      "kind": "box",
      "pos": [
        -7,
        0
      ],
      "label": "Image\nnginx:alpine",
      "color": 16742938
    },
    "c1": {
      "kind": "box",
      "pos": [
        -1,
        0
      ],
      "label": "Container web",
      "color": 3103743
    },
    "c2": {
      "kind": "box",
      "pos": [
        -1,
        3.6
      ],
      "label": "Container web2",
      "color": 3103743
    },
    "br": {
      "kind": "pc",
      "pos": [
        6.8,
        0
      ],
      "label": "Browser"
    },
    "vol": {
      "kind": "box",
      "pos": [
        -1,
        -3.6
      ],
      "label": "Volume",
      "color": 1681780
    }
  },
  "links": [
    [
      "img",
      "c1"
    ],
    [
      "img",
      "c2"
    ],
    [
      "br",
      "c1"
    ],
    [
      "c1",
      "vol"
    ]
  ],
  "steps": [
    {
      "show": [
        "img"
      ],
      "notes": {
        "img": "templat"
      }
    },
    {
      "show": [
        "img",
        "c1"
      ],
      "packets": [
        {
          "path": [
            "img",
            "c1"
          ],
          "color": 3103743,
          "label": "docker run",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "img",
        "c1",
        "c2"
      ],
      "packets": [
        {
          "path": [
            "img",
            "c1"
          ],
          "color": 3103743,
          "label": "container 1",
          "speed": 0.2,
          "phase": 0
        },
        {
          "path": [
            "img",
            "c2"
          ],
          "color": 3103743,
          "label": "container 2",
          "speed": 0.2,
          "phase": 0.4
        }
      ]
    },
    {
      "show": [
        "img",
        "c1",
        "br"
      ],
      "notes": {
        "c1": "-p 8080:80"
      },
      "packets": [
        {
          "path": [
            "br",
            "c1"
          ],
          "color": 16742938,
          "label": "host :8080",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "c1",
        "vol",
        "br"
      ],
      "packets": [
        {
          "path": [
            "c1",
            "vol"
          ],
          "color": 1681780,
          "label": "data",
          "speed": 0.2
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
