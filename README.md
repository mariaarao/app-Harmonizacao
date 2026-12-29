# Áurea | Protótipo de planejamento facial

Use exclusivamente modelos fictícios. Os projetos ficam em memória. O seletor do sistema pode manter cópias de fotos em cache. Não há autenticação, prontuário persistente, sincronização, cobrança ou isolamento de contas.

## Executar

### Pré-requisitos

- Node.js 22.14 ou compatível com o Expo SDK 54
- npm
- Para usar dispositivo ou emulador: Expo Go compatível com o SDK 54, ou emulador configurado

### Instalação

Na raiz do projeto, instale as dependências:

```bash
npm ci
```

### Iniciar no navegador

```bash
npm run web
```

O Expo inicia o servidor de desenvolvimento e informa no terminal o endereço local para abrir no navegador.

### Testar no Android

#### Dispositivo físico

1. Instale no celular o Expo Go compatível com o Expo SDK 54.
2. Conecte o computador e o celular à mesma rede Wi-Fi.
3. Na raiz do projeto, inicie o Expo:

   ```bash
   npm start
   ```

4. Escaneie o QR code exibido no terminal com o Expo Go. Se a rede local bloquear a conexão, inicie usando o túnel:

   ```bash
   npx expo start --tunnel
   ```

#### Emulador Android

1. Instale e configure o Android Studio e crie/inicie um dispositivo virtual (AVD).
2. Com o emulador aberto, rode na raiz do projeto:

   ```bash
   npm start
   ```

3. Pressione `a` no terminal do Expo para abrir o app no emulador.

O comando `npm run android` não está configurado neste projeto. Para testar com Expo Go, use `npm start` e abra pelo QR code ou pela tecla `a` no emulador.

### Gerar exportação

```bash
npx expo export --platform all
```

A publicação nas lojas exige builds nativas e assinatura.
## Roteiro
Crie um projeto, importe uma imagem frontal não espelhada em Antes e depois e abra Mapa facial. Mova o ponto da região selecionada. Trocar a foto inicial redefine as posições. Os pontos representam regiões e não trajetos ou locais de injeção. A ficha registra apenas região, procedimento e quantidade opcional. As guias são fixas. A máscara não remove o fundo real. No navegador a câmera depende do seletor do dispositivo. Compare duas imagens e alterne a simulação ilustrada. Preencha o questionário e alterne entre projetos.

## Antes do piloto comercial
Projetar contas por clínica, permissões, criptografia, consentimento de imagem, auditoria, retenção e exclusão, cópias de segurança e avaliação de privacidade. Validar o questionário e a finalidade clínica com especialistas. Avaliar requisitos regulatórios no país de lançamento. Testar alinhamento e segmentação em diferentes aparelhos e tons de pele. Planejar assinaturas mensais por profissional e gestão de cancelamentos. Não usar a ilustração para estimar volume ou indicar tratamento.
## Comparativo da clínica
Em Antes e depois, adicione as fotos e informe a identificação da clínica, profissional e CRO com UF. Registro da clínica e telefone são opcionais. O modelo é para documentação interna e usa as imagens completas. Confira a orientação e os dados antes de salvar. O PNG exportado permanece no destino escolhido mesmo após encerrar a sessão. Use somente dados fictícios. As configurações são comuns aos projetos e temporárias.
A demonstração abre no comparativo fictício. Em Clínica, edite os dados. Em Documentos, teste decisões simuladas, sem assinatura real. Alterações no plano, fotos ou respostas zeram as decisões de teste. demo.js contém duas imagens sintéticas.


