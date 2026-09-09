// Map kata kunci Kelantan ke JavaScript
const KATA_KUNCI = {
  poyok: 'const',
  buat: 'let',
  royak: 'console.log',
  sungguh: true,
  doyok: false
};

module.exports = function({ types: t }) {
  return {
    visitor: {
      // Menukar pembolehubah & fungsi khas
      Identifier(path) {
        if (path.node.name === 'royak') {
          path.replaceWith(
            t.memberExpression(t.identifier('console'), t.identifier('log'))
          );
        }
      },
      // Menukar poyok / buat kepada const / let
      VariableDeclaration(path) {
        if (path.node.kind === 'poyok') {
          path.node.kind = 'const';
        } else if (path.node.kind === 'buat') {
          path.node.kind = 'let';
        }
      }
    }
  };
};