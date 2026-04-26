import { Router, type IRouter } from "express";
import { SubmitContactMessageBody } from "@workspace/api-zod";
import { db, contactMessagesTable } from "@workspace/db";

const router: IRouter = Router();

router.post("/contact", async (req, res) => {
  const parsed = SubmitContactMessageBody.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message ?? "Invalid request body",
    });
    return;
  }

  try {
    const [inserted] = await db
      .insert(contactMessagesTable)
      .values({
        name: parsed.data.name,
        email: parsed.data.email,
        message: parsed.data.message,
      })
      .returning({
        id: contactMessagesTable.id,
        createdAt: contactMessagesTable.createdAt,
      });

    if (!inserted) {
      throw new Error("Insert returned no rows");
    }

    res.status(201).json({
      id: String(inserted.id),
      receivedAt: inserted.createdAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to persist contact message");
    res.status(500).json({ error: "Failed to save your message" });
  }
});

export default router;
