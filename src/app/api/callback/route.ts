import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  const client_id = process.env.GITHUB_CLIENT_ID;
  const client_secret = process.env.GITHUB_CLIENT_SECRET;

  if (!client_id || !client_secret) {
    const errorHtml = getHtmlResponse(null, "As variáveis de ambiente GITHUB_CLIENT_ID e GITHUB_CLIENT_SECRET não estão configuradas.");
    return new NextResponse(errorHtml, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  if (!code) {
    const errorHtml = getHtmlResponse(null, "Nenhum código de autorização foi retornado do GitHub.");
    return new NextResponse(errorHtml, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }

  try {
    // Troca o código temporário do GitHub pelo token de acesso
    const response = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id,
        client_secret,
        code,
      }),
    });

    const data = await response.json();

    if (data.error) {
      const errorHtml = getHtmlResponse(null, data.error_description || data.error);
      return new NextResponse(errorHtml, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    if (!data.access_token) {
      const errorHtml = getHtmlResponse(null, "Token de acesso não encontrado na resposta do GitHub.");
      return new NextResponse(errorHtml, {
        headers: { "Content-Type": "text/html; charset=utf-8" },
      });
    }

    // Renderiza a página HTML com o postMessage de sucesso para o Decap CMS
    const successHtml = getHtmlResponse(data.access_token, null);
    return new NextResponse(successHtml, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  } catch (err: any) {
    const errorHtml = getHtmlResponse(null, err.message || "Erro de conexão com o GitHub.");
    return new NextResponse(errorHtml, {
      headers: { "Content-Type": "text/html; charset=utf-8" },
    });
  }
}

function getHtmlResponse(token: string | null, error: string | null) {
  return `
    <!DOCTYPE html>
    <html lang="pt-BR">
    <head>
      <meta charset="utf-8">
      <title>Autorizando Vem Também...</title>
      <style>
        body {
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          height: 100vh;
          margin: 0;
          background-color: #faf7f2;
          color: #1f2937;
        }
        .container {
          text-align: center;
          padding: 2rem;
          border-radius: 12px;
          background: white;
          box-shadow: 0 4px 6px rgba(0,0,0,0.05);
          max-width: 400px;
        }
        h2 { margin-bottom: 0.5rem; color: #1b4332; }
        p { color: #6b7280; font-size: 0.95rem; }
        .spinner {
          border: 4px solid rgba(0, 0, 0, 0.1);
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border-left-color: #d4af37;
          animation: spin 1s linear infinite;
          margin: 1.5rem auto;
        }
        .error-icon {
          color: #ef4444;
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      </style>
    </head>
    <body>
      <div class="container">
        ${
          error
            ? `
            <div class="error-icon">⚠️</div>
            <h2>Erro de Autenticação</h2>
            <p>${error}</p>
            <p style="font-size: 0.8rem; margin-top: 1.5rem; color: #9ca3af;">Você pode fechar esta janela e tentar novamente.</p>
          `
            : `
            <div class="spinner"></div>
            <h2>Conectando ao Painel</h2>
            <p>Autenticação concluída! Enviando credenciais...</p>
          `
        }
      </div>
      <script>
        (function() {
          const token = ${token ? JSON.stringify(token) : "null"};
          const error = ${error ? JSON.stringify(error) : "null"};
          
          if (token) {
            window.opener.postMessage(
              'authorization:github:success:' + JSON.stringify({ token: token, provider: 'github' }),
              window.location.origin
            );
            // Fallback para todos os origins caso esteja em localhost / deploy preview
            window.opener.postMessage(
              'authorization:github:success:' + JSON.stringify({ token: token, provider: 'github' }),
              '*'
            );
            setTimeout(() => {
              window.close();
            }, 1000);
          } else {
            window.opener.postMessage(
              'authorization:github:error:' + JSON.stringify(error || 'Erro desconhecido durante o login.'),
              '*'
            );
            setTimeout(() => {
              window.close();
            }, 5000);
          }
        })();
      </script>
    </body>
    </html>
  `;
}
