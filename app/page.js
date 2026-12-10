import Confetti from "./confetti";

async function getTotalContents() {
  const response = await fetch(
    "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new&with_children=true",
    { next: { revalidate: 60 } },
  );
  return Number(response.headers.get("x-pagination-total-rows"));
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main style={{ textAlign: "center", padding: 16 }}>
      <Confetti recycle={false} />
      <h1>
        Estamos nesse exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia.
      </h1>
      <p>
        {totalContents.toLocaleString("pt-BR")} conteúdos publicados no TabNews
      </p>
      <a href="https://www.tabnews.com.br">Acesse o site oficial</a>
    </main>
  );
}
