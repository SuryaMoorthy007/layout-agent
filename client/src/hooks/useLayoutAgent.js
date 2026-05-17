import { useState } from "react";

import axios from "axios";

import initialLayout
from "../data/initialLayout.json";

export function useLayoutAgent() {

  const [layout, setLayout] =
    useState(initialLayout);

  const [messages, setMessages] =
    useState([]);

  const [loading, setLoading] =
    useState(false);

  async function sendMessage(text) {

    const userMsg = {
      role: "user",
      content: text,
    };

    setMessages((prev) => [
      ...prev,
      userMsg,
    ]);

    setLoading(true);

    try {

      const { data } =
        await axios.post(
          "http://localhost:3001/api/chat",
          {
            message: text,
            layout,
          }
        );

      setLayout(
        data.updatedLayout
      );

      setMessages((prev) => [
        ...prev,

        {
          role: "assistant",
          content:
            data.explanation,
        },
      ]);

    } catch (err) {

      console.log(err);
    }

    setLoading(false);
  }

  return {
    layout,
    messages,
    loading,
    sendMessage,
  };
}

