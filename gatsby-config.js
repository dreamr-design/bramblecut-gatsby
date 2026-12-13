const site = require('./site.config');

/** @type {import('gatsby').GatsbyConfig} */
module.exports = {
  siteMetadata: site,
  plugins: [
    { resolve: 'gatsby-source-filesystem', options: { name: 'posts', path: `${__dirname}/content/posts` } },
    'gatsby-transformer-remark',
  ],
};
