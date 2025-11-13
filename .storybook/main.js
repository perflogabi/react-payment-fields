module.exports = {
  stories: ['../stories/**/*.stories.@(ts|tsx|js|jsx)'],
  addons: ['@storybook/addon-links', '@storybook/addon-essentials'],
  framework: {
    name: '@storybook/react-webpack5',
    options: {}
  },
  // https://storybook.js.org/docs/react/configure/typescript#mainjs-configuration
  typescript: {
    check: false, // Desabilita type-check durante o build para evitar erros de compilação
    reactDocgen: 'react-docgen-typescript',
  },
  babel: async (options) => {
    options.presets = options.presets || [];
    options.presets.push('@babel/preset-typescript');
    return options;
  },
};


