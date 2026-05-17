export function resizeArtboard(
  layout,
  width,
  height
) {

  const updated =
    structuredClone(layout);

  const rootId =
    updated.rootNodes[0];

  const artboard =
    updated.nodes[rootId];

  artboard.width = width;
  artboard.height = height;

  artboard.children.forEach((id) => {

    const node =
      updated.nodes[id];

    node.x = node.nx * width;
    node.y = node.ny * height;

    node.width =
      node.nw * width;

    node.height =
      node.nh * height;

    if (
      node.fontSizeRatio &&
      node.style?.visual
    ) {

      node.style.visual.fontSize =
        Math.round(
          node.fontSizeRatio * width
        );
    }
  });

  return updated;
}

export function moveNode(
  layout,
  nodeId,
  position
) {

  const updated =
    structuredClone(layout);

  const rootId =
    updated.rootNodes[0];

  const artboard =
    updated.nodes[rootId];

  const node =
    updated.nodes[nodeId];

  if (!node) return updated;

  switch (position) {

    case "top":
      node.y = 50;
      break;

    case "bottom":
      node.y =
        artboard.height -
        node.height -
        50;
      break;

    case "center":

      node.x =
        (artboard.width -
          node.width) / 2;

      node.y =
        (artboard.height -
          node.height) / 2;

      break;
  }

  node.nx =
    node.x / artboard.width;

  node.ny =
    node.y / artboard.height;

  return updated;
}

export function resizeText(
  layout,
  nodeId,
  scale
) {

  const updated =
    structuredClone(layout);

  const node =
    updated.nodes[nodeId];

  if (
    !node?.style?.visual?.fontSize
  ) {
    return updated;
  }

  node.style.visual.fontSize *= scale;

  return updated;
}