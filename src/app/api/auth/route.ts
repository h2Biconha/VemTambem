import { NextResponse } from "next/server";

export async function GET() {
  const client_id = process.env.GITHUB_CLIENT_ID;
  if (!client_id) {
    return NextResponse.json(
      { error: "A variável GITHUB_CLIENT_ID não está configurada no painel da Vercel." },
      { status: 500 }
    );
  }

  // Redireciona o usuário para a página de login do GitHub solicitando acesso ao repositório
  const githubAuthUrl = `https://github.com/login/oauth/authorize?client_id=${client_id}&scope=repo,user`;
  return NextResponse.redirect(githubAuthUrl);
}
