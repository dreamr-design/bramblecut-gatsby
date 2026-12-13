import { graphql } from 'gatsby';

// The fields of a post the blog's two templates query
export const postFields = graphql`
  fragment PostFields on MarkdownRemark {
    fields {
      slug
      url
    }
    frontmatter {
      title
      description
      date(formatString: "MMMM D, YYYY")
      cover
      alt
    }
  }
`;

/**
 * A queried post as the pages read it
 * @param {object} node - The post's MarkdownRemark node, its html included on its own page
 * @returns {object} { slug, title, description, date, cover, alt, url, content }
 */
export function toPost({ fields, frontmatter, html }) {
  return {
    slug: fields.slug,
    title: frontmatter.title,
    description: frontmatter.description || '',
    date: frontmatter.date,
    cover: frontmatter.cover ? `/assets/${frontmatter.cover}` : '',
    alt: frontmatter.alt || '',
    url: fields.url,
    content: html,
  };
}
