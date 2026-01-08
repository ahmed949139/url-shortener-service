import express from "express";
import { prisma } from '../../src/prisma';
import { authMiddleware } from "../middleware/auth";

const router = express.Router();

const MAX_FREE_URLS = 100;

const generateCode = () =>
  Math.random().toString(36).substring(2, 8);

router.post("/shorten", authMiddleware, async (req: any, res) => {
  const count = await prisma.url.count({
    where: { userId: req.user.id }
  });

  if (count >= MAX_FREE_URLS) {
    return res.status(403).json({
      message: "Free tier limit reached. Please upgrade to create more links."
    });
  }

  const shortCode = generateCode();

  const url = await prisma.url.create({
    data: {
      longUrl: req.body.longUrl,
      shortCode,
      userId: req.user.id
    }
  });

  res.json({
    shortUrl: `${process.env.BASE_URL}/${shortCode}`
  });
});

router.get("/dashboard", authMiddleware, async (req: any, res) => {
  const urls = await prisma.url.findMany({
    where: { userId: req.user.id },
    orderBy: { createdAt: "desc" }
  });

  res.json(urls);
});

router.delete("/:id", authMiddleware, async (req: any, res) => {
  await prisma.url.delete({
    where: {
      id: req.params.id,
      userId: req.user.id
    }
  });

  res.json({ success: true });
});

export default router;
