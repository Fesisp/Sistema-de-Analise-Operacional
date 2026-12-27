# Painel de análise operacional

Demonstração em React de um painel para acompanhar equipamentos, disponibilidade de rede e alertas. Os indicadores usam **dados simulados**. O painel permite explorar a apresentação das informações sem depender de sistemas externos.

## Como explorar o código

1. Consulte os exemplos em [src/mockData.js](src/mockData.js).
2. Abra [src/App.jsx](src/App.jsx) para ver como os dados chegam à interface.
3. Compare os [componentes de visualização](src/components/) e identifique como cada indicador é representado.
4. Em uma cópia local, altere um valor de exemplo e confira se os gráficos e os totais permanecem coerentes.

## Execução local

Com Node.js e npm instalados, execute na raiz do repositório:

```sh
npm install
npm run dev
```

Abra o endereço exibido pelo Vite. Para conferir a versão compilada, encerre o servidor de desenvolvimento e execute:

```sh
npm run build
npm run preview
```

## Tecnologias

React organiza a interface em componentes. Recharts apresenta as séries de dados, Tailwind CSS define os estilos e Vite prepara o ambiente local e a compilação.
