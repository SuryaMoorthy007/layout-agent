export default function WireframePreview({
  layout
}) {

  const rootId =
    layout.rootNodes[0];

  const artboard =
    layout.nodes[rootId];

  return (

    <div
      style={{
        position: "relative",
        width: "500px",
        height: "500px",
        background: "white",
        marginBottom: "20px",
        overflow: "hidden",
        border: "2px solid black",
      }}
    >

      {artboard.children.map((id) => {

        const node =
          layout.nodes[id];

        return (

          <div
            key={id}

            style={{

              position: "absolute",

              left:
                `${node.nx * 100}%`,

              top:
                `${node.ny * 100}%`,

              width:
                `${node.nw * 100}%`,

              height:
                `${node.nh * 100}%`,

              border:
                node.type === "text"
                  ? "1px dashed blue"
                  : "1px solid red",

              overflow: "hidden",

              fontSize: "10px",

              color: "black",

              pointerEvents: "none",
            }}
          >

            {
              node.data?.content
              || node.name
            }

          </div>
        );
      })}
    </div>
  );
}