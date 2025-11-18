const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    entry: {
      main: './assets/js/main.js',
      'main-styles': './assets/scss/main.scss',
      'editor-styles': './assets/scss/editor.scss',
      'feature-card-edit': './blocks/feature-card/edit.js',
      'feature-card-save': './blocks/feature-card/save.js',
      'feature-card-view': './blocks/feature-card/view.js',
      'feature-card-style': './blocks/feature-card/style.scss',
    },
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: (pathData) => {
        // JavaScript files
        if (pathData.chunk.name === 'main') {
          return 'js/main.js';
        }
        if (pathData.chunk.name === 'feature-card-edit') {
          return '../blocks/feature-card/edit.js';
        }
        if (pathData.chunk.name === 'feature-card-save') {
          return '../blocks/feature-card/save.js';
        }
        if (pathData.chunk.name === 'feature-card-view') {
          return '../blocks/feature-card/view.js';
        }
        // CSS files will be handled by MiniCssExtractPlugin
        return 'js/[name].js';
      },
      clean: false,
    },
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: [
                '@babel/preset-env',
                ['@babel/preset-react', { runtime: 'automatic' }],
              ],
            },
          },
        },
        {
          test: /\.scss$/,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: [
                    require('tailwindcss'),
                    require('autoprefixer'),
                  ],
                },
              },
            },
            'sass-loader',
          ],
        },
        {
          test: /\.css$/,
          use: [
            MiniCssExtractPlugin.loader,
            'css-loader',
            {
              loader: 'postcss-loader',
              options: {
                postcssOptions: {
                  plugins: [
                    require('tailwindcss'),
                    require('autoprefixer'),
                  ],
                },
              },
            },
          ],
        },
      ],
    },
    plugins: [
      new MiniCssExtractPlugin({
        filename: (pathData) => {
          if (pathData.chunk.name === 'main-styles') {
            return 'css/main.css';
          }
          if (pathData.chunk.name === 'editor-styles') {
            return 'css/editor.css';
          }
          if (pathData.chunk.name === 'feature-card-style') {
            return '../blocks/feature-card/style.css';
          }
          return 'css/[name].css';
        },
      }),
    ],
    resolve: {
      extensions: ['.js', '.jsx'],
    },
    externals: {
      '@wordpress/block-editor': ['wp', 'blockEditor'],
      '@wordpress/blocks': ['wp', 'blocks'],
      '@wordpress/components': ['wp', 'components'],
      '@wordpress/element': ['wp', 'element'],
      '@wordpress/i18n': ['wp', 'i18n'],
      'react': 'React',
      'react-dom': 'ReactDOM',
    },
    devtool: isProduction ? false : 'source-map',
    mode: isProduction ? 'production' : 'development',
  };
};
