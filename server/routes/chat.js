import express from "express";

import { askLLM }
from "../services/llmService.js";

import {
  resizeArtboard,
  moveNode,
  resizeText,
}
from "../services/layoutTransforms.js";

const router = express.Router();

const semanticMap = {

  headline:
    "text_1778486306230_8",

  subheadline:
    "text_1778486136643_7",

  product:
    "img_1778489515746_17",

  badge:
    "circle_1778488914968_15",

  discount:
    "text_1778489078397_16",

  cta:
    "text_1778486004640_6",
};

router.post(
  "/",
  async (req, res) => {

    try {

      const {
        message,
        layout
      } = req.body;

      const raw =
        await askLLM(message);

      const action =
        JSON.parse(raw);

      let updatedLayout =
        layout;

      if (
        action.action ===
        "resize_artboard"
      ) {

        updatedLayout =
          resizeArtboard(
            layout,
            action.width,
            action.height
          );
      }

      if (
        action.action ===
        "move_node"
      ) {

        updatedLayout =
          moveNode(
            layout,
            semanticMap[
              action.target
            ],
            action.position
          );
      }

      if (
        action.action ===
        "resize_text"
      ) {

        updatedLayout =
          resizeText(
            layout,
            semanticMap[
              action.target
            ],
            action.scale
          );
      }

      res.json({
        explanation:
          "Layout updated successfully",

        updatedLayout,
      });

    } catch (err) {

      console.log(err);

      res.status(500).json({
        error:
          "Something went wrong",
      });
    }
  }
);

export default router;