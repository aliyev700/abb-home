import fs from "fs";
import path from "path";

export default function handler(req, res) {
  const filePath = path.join(process.cwd(), "data", "pagesData.json");
  const fileData = fs.readFileSync(filePath);
  const pages = JSON.parse(fileData);

  const { locale = "en", page = "home" } = req.query;

  if (req.method === "GET") {
    const data = pages.find(p => p.page === page && p.locale === locale);
    return res.status(200).json(data || {});
  }

  res.status(405).end(); // метод не GET
}
