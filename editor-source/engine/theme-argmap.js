/*
 * Authentic MindMup argument-mapping theme, extracted verbatim from a .mup
 * file saved by the current MindMup product (the file embeds the resolved
 * theme JSON under its top-level "theme" key). This is the product's own
 * spec — colors, spacing, badge geometry — not a reconstruction.
 *
 * Registry: .mup files reference themes by name (attr.theme). Files that
 * embed a full theme use it directly; for name-only files we resolve here.
 * argMappingHighImpact currently aliases argMappingSimple: its real spec
 * (connector labels like "because"/"but") has not been recovered yet.
 */
const argMappingSimple = {
 "name": "MindMup Top Down Argument Mapping",
 "connectorEditingContext": {
  "name": "argument-mapping",
  "allowed": [
   "width",
   "label"
  ],
  "defaults": {
   "width": 3
  }
 },
 "blockThemeOverrides": true,
 "layout": {
  "orientation": "top-down",
  "spacing": {
   "h": 20,
   "v": 60
  }
 },
 "node": [
  {
   "name": "default",
   "cornerRadius": 5,
   "backgroundColor": "#ffffff",
   "border": {
    "type": "surround",
    "line": {
     "color": "#707070",
     "width": 1
    }
   },
   "shadow": [
    {
     "color": "#070707",
     "opacity": 0.3,
     "offset": {
      "width": 2,
      "height": 2
     },
     "radius": 2
    }
   ],
   "text": {
    "margin": 5,
    "alignment": "start",
    "maxWidth": 146,
    "color": "#4F4F4F",
    "lightColor": "#EEEEEE",
    "darkColor": "#000000",
    "font": {
     "lineSpacing": 5,
     "lineSpacingPx": 6.6,
     "size": 10,
     "sizePx": 13.3,
     "weight": "light"
    }
   },
   "connections": {
    "default": {
     "h": "center-separated",
     "v": "base"
    },
    "from": {
     "horizontal": {
      "h": "center-separated",
      "v": "base"
     }
    },
    "to": {
     "h": "center",
     "v": "top"
    }
   },
   "decorations": {
    "height": 20,
    "edge": "top",
    "overlap": true,
    "position": "end",
    "margin": 2,
    "label": {
     "border": 1,
     "cornerRadius": 11,
     "margin": 2,
     "font": {
      "lineSpacing": 0,
      "lineSpacingPx": 0,
      "size": 9,
      "sizePx": 12,
      "weight": "bold"
     }
    },
    "cornerRadius": 12,
    "backgroundColor": "#22aae0",
    "opacity": 0.8,
    "color": "#ffffff"
   }
  },
  {
   "name": "attr_implicit_claim",
   "border": {
    "type": "surround",
    "line": {
     "color": "#707070",
     "width": 1,
     "style": "dashed"
    }
   }
  },
  {
   "name": "activated",
   "border": {
    "type": "surround",
    "line": {
     "color": "#22AAE0",
     "width": 3,
     "style": "dotted"
    }
   }
  },
  {
   "name": "activated.attr_implicit_claim",
   "border": {
    "type": "surround",
    "line": {
     "color": "#22AAE0",
     "width": 3,
     "style": "dashed"
    }
   }
  },
  {
   "name": "selected",
   "shadow": [
    {
     "color": "#000000",
     "opacity": 0.9,
     "offset": {
      "width": 2,
      "height": 2
     },
     "radius": 2
    }
   ]
  },
  {
   "name": "collapsed",
   "shadow": [
    {
     "color": "#888888",
     "offset": {
      "width": 0,
      "height": 1
     },
     "radius": 0
    },
    {
     "color": "#FFFFFF",
     "offset": {
      "width": 0,
      "height": 3
     },
     "radius": 0
    },
    {
     "color": "#888888",
     "offset": {
      "width": 0,
      "height": 4
     },
     "radius": 0
    },
    {
     "color": "#FFFFFF",
     "offset": {
      "width": 0,
      "height": 6
     },
     "radius": 0
    },
    {
     "color": "#888888",
     "offset": {
      "width": 0,
      "height": 7
     },
     "radius": 0
    }
   ]
  },
  {
   "name": "collapsed.selected",
   "shadow": [
    {
     "color": "#FFFFFF",
     "offset": {
      "width": 0,
      "height": 1
     },
     "radius": 0
    },
    {
     "color": "#888888",
     "offset": {
      "width": 0,
      "height": 3
     },
     "radius": 0
    },
    {
     "color": "#FFFFFF",
     "offset": {
      "width": 0,
      "height": 6
     },
     "radius": 0
    },
    {
     "color": "#555555",
     "offset": {
      "width": 0,
      "height": 7
     },
     "radius": 0
    },
    {
     "color": "#FFFFFF",
     "offset": {
      "width": 0,
      "height": 10
     },
     "radius": 0
    },
    {
     "color": "#333333",
     "offset": {
      "width": 0,
      "height": 11
     },
     "radius": 0
    }
   ]
  },
  {
   "name": "attr_group",
   "cornerRadius": 10,
   "backgroundColor": "transparent",
   "border": {
    "type": "overline"
   },
   "shadow": [
    {
     "color": "transparent"
    }
   ],
   "text": {
    "margin": 0,
    "alignment": "center",
    "color": "#4F4F4F",
    "lightColor": "#EEEEEE",
    "darkColor": "#000000",
    "font": {
     "lineSpacing": 2.5,
     "lineSpacingPx": 3.25,
     "size": 9,
     "sizePx": 12,
     "weight": "bold"
    }
   },
   "connections": {
    "style": "supporting-group",
    "childstyle": "no-connector",
    "default": {
     "h": "center",
     "v": "base"
    },
    "from": {
     "below": {
      "h": "center",
      "v": "base"
     }
    },
    "to": {
     "h": "center",
     "v": "top"
    }
   }
  },
  {
   "name": "attr_group_supporting",
   "connections": {
    "style": "supporting-group",
    "childstyle": "no-connector",
    "default": {
     "h": "center",
     "v": "base"
    },
    "from": {
     "below": {
      "h": "center",
      "v": "base"
     }
    },
    "to": {
     "h": "center",
     "v": "top"
    }
   }
  },
  {
   "name": "attr_group_supporting.level_1",
   "backgroundColor": "rgba(0, 255, 0, 0.2)",
   "border": {
    "type": "surround",
    "line": {
     "color": "transparent",
     "width": 2,
     "style": "solid"
    }
   }
  },
  {
   "name": "attr_group_supporting.activated",
   "backgroundColor": "rgba(0, 255, 0, 0.2)",
   "border": {
    "type": "surround",
    "line": {
     "color": "#00FF00",
     "width": 3,
     "style": "dotted"
    }
   }
  },
  {
   "name": "attr_group_opposing",
   "connections": {
    "style": "opposing-group",
    "childstyle": "no-connector",
    "default": {
     "h": "center",
     "v": "base"
    },
    "from": {
     "below": {
      "h": "center",
      "v": "base"
     }
    },
    "to": {
     "h": "center",
     "v": "top"
    }
   }
  },
  {
   "name": "attr_group_opposing.level_1",
   "backgroundColor": "rgba(255, 0, 0, 0.2)",
   "border": {
    "type": "surround",
    "line": {
     "color": "transparent",
     "width": 2,
     "style": "solid"
    }
   }
  },
  {
   "name": "attr_group_opposing.activated",
   "backgroundColor": "rgba(255, 0, 0, 0.2)",
   "border": {
    "type": "surround",
    "line": {
     "color": "#FF0000",
     "width": 3,
     "style": "dotted"
    }
   }
  },
  {
   "name": "attr_group_supporting.droppable",
   "backgroundColor": "rgba(0, 255, 0, 0.6)",
   "border": {
    "type": "surround",
    "line": {
     "color": "#00FF00",
     "width": 3,
     "style": "dashed"
    }
   }
  },
  {
   "name": "attr_group_opposing.droppable",
   "backgroundColor": "rgba(255, 0, 0, 0.6)",
   "border": {
    "type": "surround",
    "line": {
     "color": "#FF0000",
     "width": 3,
     "style": "dashed"
    }
   }
  }
 ],
 "connector": {
  "default": {
   "type": "vertical-quadratic-s-curve",
   "line": {
    "color": "#707070",
    "width": 1
   },
   "label": {
    "position": {
     "aboveEnd": 15,
     "ratio": 0.8
    },
    "backgroundColor": "white",
    "borderColor": "white",
    "text": {
     "color": "#4F4F4F",
     "font": {
      "size": 9,
      "sizePx": 12,
      "weight": "normal"
     }
    }
   }
  },
  "no-connector": {
   "type": "no-connector",
   "line": {
    "color": "#707070",
    "width": 0
   }
  },
  "supporting-group": {
   "type": "vertical-quadratic-s-curve",
   "line": {
    "color": "#339966",
    "width": 3
   },
   "label": {
    "position": {
     "aboveEnd": 15,
     "ratio": 0.8
    },
    "backgroundColor": "white",
    "borderColor": "white",
    "text": {
     "color": "#339966",
     "font": {
      "size": 9,
      "sizePx": 12,
      "weight": "normal"
     }
    }
   }
  },
  "opposing-group": {
   "type": "vertical-quadratic-s-curve",
   "line": {
    "color": "#FF0000",
    "width": 3
   },
   "label": {
    "position": {
     "aboveEnd": 15,
     "ratio": 0.8
    },
    "backgroundColor": "white",
    "borderColor": "white",
    "text": {
     "color": "#FF0000",
     "font": {
      "size": 9,
      "sizePx": 12,
      "weight": "normal"
     }
    }
   }
  },
  "no-connector.supporting-group": {
   "type": "no-connector",
   "line": {
    "color": "#339966",
    "width": 4
   },
   "label": {
    "position": {
     "ratio": 0.5
    },
    "backgroundColor": "transparent",
    "borderColor": "transparent",
    "text": {
     "color": "#339966",
     "font": {
      "size": 6,
      "sizePx": 9,
      "weight": "normal"
     }
    }
   }
  },
  "no-connector.opposing-group": {
   "type": "no-connector",
   "line": {
    "color": "#FF0000",
    "width": 4
   },
   "label": {
    "position": {
     "ratio": 0.5
    },
    "backgroundColor": "transparent",
    "borderColor": "transparent",
    "text": {
     "color": "#4F4F4F",
     "font": {
      "size": 6,
      "sizePx": 9,
      "weight": "normal"
     }
    }
   }
  }
 }
};

const argMappingHighImpact = JSON.parse(JSON.stringify(argMappingSimple));
argMappingHighImpact.name = 'MindMup Top Down Argument Mapping (high impact)';
argMappingHighImpact.connector['supporting-group'].label.defaultText = 'because...';
argMappingHighImpact.connector['opposing-group'].label.defaultText = 'but...';

module.exports = {
	default: argMappingSimple,
	argMappingSimple: argMappingSimple,
	argMappingHighImpact: argMappingHighImpact
};
