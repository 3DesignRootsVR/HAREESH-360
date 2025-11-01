var APP_DATA = {
  "scenes": [
    {
      "id": "0-front-veiw",
      "name": "FRONT VEIW",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.01253404567676597,
        "pitch": 0.03972047791879518,
        "fov": 1.1534113687395373
      },
      "linkHotspots": [
        {
          "yaw": 0.0026157696313440226,
          "pitch": 0.14783873084688537,
          "rotation": 0,
          "target": "1-sitout"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-sitout",
      "name": "SITOUT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 0.5530584970966039,
          "pitch": -0.04908850528655151,
          "rotation": 0,
          "target": "2-living"
        },
        {
          "yaw": 2.9963027451477195,
          "pitch": 0.21260695017145181,
          "rotation": 3.141592653589793,
          "target": "0-front-veiw"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-living",
      "name": "LIVING",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -0.023428754387657236,
        "pitch": 0.012708457610145274,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 1.745787123732664,
          "pitch": 0.04231646714326054,
          "rotation": 10.995574287564278,
          "target": "3-bedroom-1"
        },
        {
          "yaw": 0.8464603634090295,
          "pitch": -0.25347973195632356,
          "rotation": 6.283185307179586,
          "target": "11-bedroom-3"
        },
        {
          "yaw": -1.8939278006179041,
          "pitch": 0.008044163973931262,
          "rotation": 0,
          "target": "1-sitout"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bedroom-1",
      "name": "BEDROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 0.7924023755686918,
        "pitch": 0.030019926992856938,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 2.911013187590072,
          "pitch": 0.0010961378164342506,
          "rotation": 7.853981633974483,
          "target": "2-living"
        },
        {
          "yaw": -1.7600170415484335,
          "pitch": 0.0097640573499298,
          "rotation": 0,
          "target": "4-bathroom-1"
        },
        {
          "yaw": 2.7378239646062656,
          "pitch": 0.00766529373288094,
          "rotation": 4.71238898038469,
          "target": "5-diningkitchen"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-bathroom-1",
      "name": "BATHROOM 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -0.5705881797943047,
        "pitch": -0.0583088788755326,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 1.4712184563589403,
          "pitch": -0.00879070670779214,
          "rotation": 1.5707963267948966,
          "target": "3-bedroom-1"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-diningkitchen",
      "name": "DINING+KITCHEN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -0.02248361075962002,
        "pitch": -0.0036443049297112395,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": -2.1057497917817063,
          "pitch": -0.0032501184549111883,
          "rotation": 6.283185307179586,
          "target": "2-living"
        },
        {
          "yaw": -2.107405206121987,
          "pitch": 0.09923101710664284,
          "rotation": 1.5707963267948966,
          "target": "3-bedroom-1"
        },
        {
          "yaw": 1.3505918554967273,
          "pitch": 0.10985931219139289,
          "rotation": 0,
          "target": "6-courtyard"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-courtyard",
      "name": "COURTYARD",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -0.7061870665761862,
        "pitch": 0.0018221524648822651,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": -2.9141670532908783,
          "pitch": 0.06283638422814164,
          "rotation": 0,
          "target": "5-diningkitchen"
        },
        {
          "yaw": 0.4286102905221476,
          "pitch": 0.015459049969017258,
          "rotation": 0,
          "target": "7-laundry"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-laundry",
      "name": "LAUNDRY",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.1055513204893863,
          "pitch": 0.1650573269869895,
          "rotation": 1.5707963267948966,
          "target": "6-courtyard"
        },
        {
          "yaw": 1.8363849937692684,
          "pitch": 0.1276006263389302,
          "rotation": 4.71238898038469,
          "target": "8-bedroom-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-bedroom-2",
      "name": "BEDROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.9562215417813142,
          "pitch": 0.1001460176912019,
          "rotation": 0,
          "target": "9-bathroom-2"
        },
        {
          "yaw": -2.9769837334923857,
          "pitch": 0.10164399457163853,
          "rotation": 0,
          "target": "7-laundry"
        },
        {
          "yaw": 0.45622519931342786,
          "pitch": 0.06213256656589827,
          "rotation": 4.71238898038469,
          "target": "10-bedspace"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-bathroom-2",
      "name": "BATHROOM 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -0.08079083076209947,
        "pitch": -0.004033566341213657,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 0.9322516180754725,
          "pitch": 0.19458538771398004,
          "rotation": 0,
          "target": "8-bedroom-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-bedspace",
      "name": "BEDSPACE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.3076382731867007,
          "pitch": -0.015560727355357074,
          "rotation": 7.853981633974483,
          "target": "8-bedroom-2"
        },
        {
          "yaw": 1.7599031448751639,
          "pitch": 0.1282150137767939,
          "rotation": 0,
          "target": "13-car-porch"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-bedroom-3",
      "name": "BEDROOM 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": -0.0093979267415083,
        "pitch": 0.0018221524648680543,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 2.413445830477227,
          "pitch": -0.1145593388894568,
          "rotation": 4.71238898038469,
          "target": "12-bathroom-3"
        },
        {
          "yaw": 2.4058893426965904,
          "pitch": 0.039306325874399306,
          "rotation": 22.776546738526015,
          "target": "2-living"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-bathroom-3",
      "name": "BATHROOM 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        },
        {
          "tileSize": 512,
          "size": 4096
        }
      ],
      "faceSize": 4096,
      "initialViewParameters": {
        "yaw": 1.6528303008040233,
        "pitch": 0.0034270761033567965,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 2.7527560806378917,
          "pitch": -0.02097780808436589,
          "rotation": 0,
          "target": "11-bedroom-3"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-car-porch",
      "name": "CAR PORCH",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.4413225997054397
      },
      "linkHotspots": [
        {
          "yaw": 0.046598387216207016,
          "pitch": 0.02661172891844643,
          "rotation": 0,
          "target": "10-bedspace"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "HAREESH 360",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": true,
    "viewControlButtons": false
  }
};
