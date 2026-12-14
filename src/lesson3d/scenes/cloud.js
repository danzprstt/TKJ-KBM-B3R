import { makeFlow } from "../flow.js";

const scene = makeFlow({
  "view": {
    "pos": [
      0,
      5.5,
      15
    ],
    "target": [
      0,
      1.9,
      0
    ]
  },
  "nodes": {
    "i_net": {
      "kind": "box",
      "pos": [
        -5.6,
        0
      ],
      "label": "Jaringan",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "i_srv": {
      "kind": "box",
      "pos": [
        -5.6,
        0,
        0.62
      ],
      "label": "Server fisik",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "i_virt": {
      "kind": "box",
      "pos": [
        -5.6,
        0,
        1.24
      ],
      "label": "Virtualisasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "i_os": {
      "kind": "box",
      "pos": [
        -5.6,
        0,
        1.8599999999999999
      ],
      "label": "Sistem operasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "i_run": {
      "kind": "box",
      "pos": [
        -5.6,
        0,
        2.48
      ],
      "label": "Runtime",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "i_data": {
      "kind": "box",
      "pos": [
        -5.6,
        0,
        3.1
      ],
      "label": "Data",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "i_app": {
      "kind": "box",
      "pos": [
        -5.6,
        0,
        3.7199999999999998
      ],
      "label": "Aplikasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "p_net": {
      "kind": "box",
      "pos": [
        0,
        0
      ],
      "label": "Jaringan",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "p_srv": {
      "kind": "box",
      "pos": [
        0,
        0,
        0.62
      ],
      "label": "Server fisik",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "p_virt": {
      "kind": "box",
      "pos": [
        0,
        0,
        1.24
      ],
      "label": "Virtualisasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "p_os": {
      "kind": "box",
      "pos": [
        0,
        0,
        1.8599999999999999
      ],
      "label": "Sistem operasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "p_run": {
      "kind": "box",
      "pos": [
        0,
        0,
        2.48
      ],
      "label": "Runtime",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "p_data": {
      "kind": "box",
      "pos": [
        0,
        0,
        3.1
      ],
      "label": "Data",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "p_app": {
      "kind": "box",
      "pos": [
        0,
        0,
        3.7199999999999998
      ],
      "label": "Aplikasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "s_net": {
      "kind": "box",
      "pos": [
        5.6,
        0
      ],
      "label": "Jaringan",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "s_srv": {
      "kind": "box",
      "pos": [
        5.6,
        0,
        0.62
      ],
      "label": "Server fisik",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "s_virt": {
      "kind": "box",
      "pos": [
        5.6,
        0,
        1.24
      ],
      "label": "Virtualisasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "s_os": {
      "kind": "box",
      "pos": [
        5.6,
        0,
        1.8599999999999999
      ],
      "label": "Sistem operasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "s_run": {
      "kind": "box",
      "pos": [
        5.6,
        0,
        2.48
      ],
      "label": "Runtime",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "s_data": {
      "kind": "box",
      "pos": [
        5.6,
        0,
        3.1
      ],
      "label": "Data",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    },
    "s_app": {
      "kind": "box",
      "pos": [
        5.6,
        0,
        3.7199999999999998
      ],
      "label": "Aplikasi",
      "color": 8227488,
      "size": [
        4.4,
        0.5,
        1.2
      ]
    }
  },
  "links": [],
  "steps": [
    {
      "notes": {
        "i_app": "IaaS",
        "p_app": "PaaS",
        "s_app": "SaaS"
      },
      "colors": {
        "i_net": 8227488,
        "i_srv": 8227488,
        "i_virt": 8227488,
        "i_os": 8227488,
        "i_run": 8227488,
        "i_data": 8227488,
        "i_app": 8227488,
        "p_net": 8227488,
        "p_srv": 8227488,
        "p_virt": 8227488,
        "p_os": 8227488,
        "p_run": 8227488,
        "p_data": 8227488,
        "p_app": 8227488,
        "s_net": 8227488,
        "s_srv": 8227488,
        "s_virt": 8227488,
        "s_os": 8227488,
        "s_run": 8227488,
        "s_data": 8227488,
        "s_app": 8227488
      }
    },
    {
      "notes": {
        "i_app": "IaaS: kamu kelola OS ke atas",
        "i_net": "penyedia"
      },
      "colors": {
        "i_net": 8227488,
        "i_srv": 8227488,
        "i_virt": 8227488,
        "i_os": 3103743,
        "i_run": 3103743,
        "i_data": 3103743,
        "i_app": 3103743,
        "p_net": 8227488,
        "p_srv": 8227488,
        "p_virt": 8227488,
        "p_os": 8227488,
        "p_run": 8227488,
        "p_data": 8227488,
        "p_app": 8227488,
        "s_net": 8227488,
        "s_srv": 8227488,
        "s_virt": 8227488,
        "s_os": 8227488,
        "s_run": 8227488,
        "s_data": 8227488,
        "s_app": 8227488
      }
    },
    {
      "notes": {
        "p_app": "PaaS: kamu kelola aplikasi",
        "p_net": "penyedia"
      },
      "colors": {
        "i_net": 8227488,
        "i_srv": 8227488,
        "i_virt": 8227488,
        "i_os": 8227488,
        "i_run": 8227488,
        "i_data": 8227488,
        "i_app": 8227488,
        "p_net": 8227488,
        "p_srv": 8227488,
        "p_virt": 8227488,
        "p_os": 8227488,
        "p_run": 8227488,
        "p_data": 3103743,
        "p_app": 3103743,
        "s_net": 8227488,
        "s_srv": 8227488,
        "s_virt": 8227488,
        "s_os": 8227488,
        "s_run": 8227488,
        "s_data": 8227488,
        "s_app": 8227488
      }
    },
    {
      "notes": {
        "s_app": "SaaS: kamu hanya memakai",
        "s_net": "penyedia"
      },
      "colors": {
        "i_net": 8227488,
        "i_srv": 8227488,
        "i_virt": 8227488,
        "i_os": 8227488,
        "i_run": 8227488,
        "i_data": 8227488,
        "i_app": 8227488,
        "p_net": 8227488,
        "p_srv": 8227488,
        "p_virt": 8227488,
        "p_os": 8227488,
        "p_run": 8227488,
        "p_data": 8227488,
        "p_app": 8227488,
        "s_net": 8227488,
        "s_srv": 8227488,
        "s_virt": 8227488,
        "s_os": 8227488,
        "s_run": 8227488,
        "s_data": 8227488,
        "s_app": 16742938
      }
    }
  ]
});

export const view = scene.view;
export const create = scene.create;
