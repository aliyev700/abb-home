import mongoose from "mongoose";

const PageSchema = new mongoose.Schema({
  page: String,      // имя страницы, например "home"
  locale: String,    // язык: "en", "ru", "az"
  title: String,     // заголовок
  description: String // описание / текст
});

export default mongoose.models.Page || mongoose.model("Page", PageSchema);
