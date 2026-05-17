import { useLayoutAgent }
from "./hooks/useLayoutAgent";

import WireframePreview
from "./components/WireframePreview";

export default function App() {

  const {
    layout,
    messages,
    sendMessage,
  } = useLayoutAgent();

  async function handleSubmit(e) {

    e.preventDefault();

    const text =
      e.target.message.value;

    if (!text) return;

    await sendMessage(text);

    e.target.reset();
  }

  return (

    <div
      style={{
        display: "flex",
        height: "100vh",
      }}
    >

      {/* LEFT PANEL */}

      <div
        style={{
          width: "30%",
          background: "#111827",
          color: "white",
          padding: "20px",
          display: "flex",
          flexDirection: "column",
        }}
      >

        <h1>
          Chat Layout Agent
        </h1>

        <div
          style={{
            flex: 1,
            overflowY: "auto",
            marginBottom: "20px",
          }}
        >

          {messages.map((msg, i) => (

            <div
              key={i}

              style={{
                padding: "10px",
                marginBottom: "10px",
                background:
                  msg.role === "user"
                    ? "#2563eb"
                    : "#374151",
                borderRadius: "10px",
              }}
            >

              {msg.content}

            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>

          <input
            name="message"

            placeholder="
              Type instruction...
            "

            style={{
              width: "100%",
              padding: "15px",
              fontSize: "16px",
            }}
          />

        </form>
      </div>

      {/* RIGHT PANEL */}

      <div
        style={{
          width: "70%",
          background: "#f3f4f6",
          overflow: "auto",
          padding: "20px",
        }}
      >

        <WireframePreview
          layout={layout}
        />

        <pre
          style={{
            fontSize: "10px",
          }}
        >

          {
            JSON.stringify(
              layout,
              null,
              2
            )
          }

        </pre>
      </div>
    </div>
  );
}