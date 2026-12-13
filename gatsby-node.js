const path = require('node:path');

const POSTS_PER_PAGE = 6;
const BLOG_URL = '/blog/';

// A post's slug: its file name less the extension and a leading yyyy-mm-dd- date
function slugOf(fileName) {
  return fileName.replace(/\.[^.]+$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
}

/**
 * The url of one list page
 * @param {number} number - 1 for the first page
 * @returns {string}
 */
const listUrl = (number) => (number === 1 ? BLOG_URL : `${BLOG_URL}page/${number}/`);

// The fields the templates query, named so the site builds with no post or with none carrying a cover or its alt
exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type MarkdownRemark implements Node {
      frontmatter: Frontmatter
      fields: Fields
    }

    type Frontmatter {
      title: String!
      date: Date! @dateformat
      description: String
      cover: String
      alt: String
    }

    type Fields {
      slug: String!
      url: String!
    }
  `);
};

// Each post's slug and url, from its file name
exports.onCreateNode = ({ node, actions }) => {
  if (node.internal.type !== 'MarkdownRemark') return;
  const slug = slugOf(path.basename(node.fileAbsolutePath));
  actions.createNodeField({ node, name: 'slug', value: slug });
  actions.createNodeField({ node, name: 'url', value: `${BLOG_URL}${slug}/` });
};

// One page per post, then the list pages of 6 posts, each with the newer and older page's url
exports.createPages = async ({ graphql, actions }) => {
  const { data, errors } = await graphql('{ allMarkdownRemark { nodes { id fields { url } } } }');
  if (errors) throw new Error(`The posts could not be read: ${errors.map((error) => error.message).join(', ')}`);

  const posts = data.allMarkdownRemark.nodes;
  for (const { id, fields } of posts) {
    actions.createPage({ path: fields.url, component: path.resolve('src/templates/blog-post.js'), context: { id } });
  }

  const count = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  for (let number = 1; number <= count; number += 1) {
    actions.createPage({
      path: listUrl(number),
      component: path.resolve('src/templates/blog-list.js'),
      context: {
        limit: POSTS_PER_PAGE,
        skip: (number - 1) * POSTS_PER_PAGE,
        paginator: { prev: number > 1 ? listUrl(number - 1) : null, next: number < count ? listUrl(number + 1) : null },
      },
    });
  }
};
