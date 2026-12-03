# Nicoverse — recuperação a partir do HTML enviado

O arquivo `index.html` contém **exatamente o HTML fornecido**, sem edição de conteúdo.

## O que já está neste pacote

- `index.html`: conteúdo HTML original integral (texto, seções, links e marcação).
- `visualizar_online.html`: versão para abrir no navegador que carrega CSS, JavaScript e imagens diretamente do Nicoverse publicado na Netlify (precisa de Internet).
- `CONTEUDO_EXTRAIDO.md`: cópia textual organizada das seções, links e mídias existentes na página.
- `manifesto_arquivos.json`: lista de **56** arquivos indicados pelo HTML e por páginas auxiliares (CSS, JS, SVG, imagens, certificações, Markdown).
- `recuperar_arquivos.py`: script Python que baixa esses recursos, via HTTPS, do endereço Netlify indicado no HTML.
- Pastas `assets/` e `icons/` organizadas para receber os arquivos.

**Importante:** um HTML salvo sozinho não carrega dentro de si os arquivos de imagem, CSS ou JS referenciados. Portanto, esses recursos não estão incluídos neste ZIP como dados originais. Não foi possível baixá-los diretamente no ambiente de criação do pacote. Eles podem ser recuperados do site publicado caso ainda estejam disponíveis.

## Como completar a recuperação dos recursos

1. Extraia o arquivo ZIP no Windows.
2. Abra a pasta extraída com o VS Code.
3. Abra o terminal dentro da pasta e execute:

   ```powershell
   python recuperar_arquivos.py
   ```

4. Depois, para testar como site estático local:

   ```powershell
   python -m http.server 8000
   ```

5. Acesse `http://localhost:8000/` no navegador.

Se ainda não tiver Python configurado, abra primeiro `visualizar_online.html` no navegador com conexão ativa para ver o conteúdo publicado.

O script usa apenas a origem `https://nicoverse.netlify.app/`, não executa os arquivos baixados e não altera o antivírus. Se o Windows alertar sobre um arquivo recuperado, **não ignore o alerta**: examine o relatório e faça a verificação antes de abrir.

## Limitações importantes

- O pacote não contém o código-fonte de outros projetos citados no portfólio, apenas o site Nicoverse.
- Conteúdo dinâmico de serviços externos (como envios do formulário) depende desses serviços.
- Alguns recursos podem ter sido removidos do site de origem. O script mostra as falhas em `relatorio_recuperacao.json`.
- Não foi feita análise antivírus certificada dos arquivos remotos.
