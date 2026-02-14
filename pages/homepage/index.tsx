import { useEffect, useState } from "react";

type PageData = {
  page: string;
  locale: string;
  title: string;
  description: string;
};

export default function Home() {
  const [data, setData] = useState<PageData | null>(null);

  useEffect(() => {
    fetch("/api/page?page=home&locale=en")
      .then(res => res.json())
      .then((json: PageData) => setData(json));
  }, []);

  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>{data.title}</h1>
      <p>{data.description}</p>
    </div>
  );
}
