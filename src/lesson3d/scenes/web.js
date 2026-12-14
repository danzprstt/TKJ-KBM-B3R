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
      -0.8
    ]
  },
  "nodes": {
    "br": {
      "kind": "pc",
      "pos": [
        -7,
        0
      ],
      "label": "Browser"
    },
    "ng": {
      "kind": "server",
      "pos": [
        0,
        0
      ],
      "label": "Nginx :80"
    },
    "conf": {
      "kind": "box",
      "pos": [
        0,
        -3.8
      ],
      "label": "Server block\n(sites-enabled)",
      "color": 16742938
    },
    "root": {
      "kind": "box",
      "pos": [
        6.5,
        -0.0
      ],
      "label": "Folder root\n/var/www/html",
      "color": 1681780
    }
  },
  "links": [
    [
      "br",
      "ng"
    ],
    [
      "ng",
      "conf"
    ],
    [
      "ng",
      "root"
    ]
  ],
  "steps": [
    {
      "show": [
        "br",
        "ng"
      ],
      "packets": [
        {
          "path": [
            "br",
            "ng"
          ],
          "color": 3103743,
          "label": "GET /index.html",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "br",
        "ng",
        "conf"
      ],
      "notes": {
        "conf": "listen 80\nroot /var/www/html"
      },
      "packets": [
        {
          "path": [
            "ng",
            "conf",
            "ng"
          ],
          "color": 16742938,
          "label": "cocokkan",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "ng",
        "conf",
        "root"
      ],
      "packets": [
        {
          "path": [
            "ng",
            "root",
            "ng"
          ],
          "color": 1681780,
          "label": "index.html",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "br",
        "ng",
        "root"
      ],
      "packets": [
        {
          "path": [
            "ng",
            "br"
          ],
          "color": 1681780,
          "label": "200 OK + HTML",
          "speed": 0.2
        }
      ]
    },
    {
      "show": [
        "br",
        "ng",
        "root"
      ],
      "notes": {
        "root": "tidak ada"
      },
      "colors": {
        "root": 15026253
      },
      "packets": [
        {
          "path": [
            "ng",
            "br"
          ],
          "color": 15026253,
          "label": "404 Not Found",
          "speed": 0.2
        }
      ]
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
