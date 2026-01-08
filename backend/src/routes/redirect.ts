import express from "express";
import { prisma } from '../../src/prisma';

const router = express.Router();

router.get("/:code", async (req, res) => {
  const url = await prisma.url.findUnique({
    where: { shortCode: req.params.code }
  });

  if (!url) return res.status(404).send("Not found");

  await prisma.url.update({
    where: { id: url.id },
    data: { clicks: { increment: 1 } }
  });

  res.redirect(url.longUrl);
});

export default router;