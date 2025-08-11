import express from "express";
import Form from "../models/Form.js";
import Response from "../models/Response.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const body = req.body;
    if (!body.title) return res.status(400).json({ error: "Title required" });
    const form = new Form(body);
    await form.save();
    res.json({ success: true, form });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  const forms = await Form.find().sort({ createdAt: -1 }).select("title createdAt");
  res.json({ success: true, forms });
});

router.get("/:id", async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) return res.status(404).json({ error: "Form not found" });
    res.json({ success: true, form });
  } catch (err) {
    res.status(400).json({ error: "Invalid id" });
  }
});

router.post("/:id/responses", async (req, res) => {
  try {
    const { answers } = req.body;
    const resp = new Response({
      formId: req.params.id,
      answers,
      meta: { ip: req.ip, userAgent: req.get("User-Agent") }
    });
    await resp.save();
    res.json({ success: true, response: resp });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id/responses", async (req, res) => {
  try {
    const responses = await Response.find({ formId: req.params.id }).sort({ createdAt: -1 });
    res.json({ success: true, responses });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
