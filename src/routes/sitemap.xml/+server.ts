import type { RequestHandler } from '@sveltejs/kit';
import * as sitemap from 'super-sitemap';

// import * as blog from '$lib/data/blog';

export const prerender = true; // optional

// export const GET: RequestHandler = async () => {
//   // Get data for parameterized routes however you need to; this is only an example.
//   let blogSlugs, blogTags;
//   try {
//     [blogSlugs, blogTags] = await Promise.all([blog.getSlugs(), blog.getTags()]);
//   } catch (err) {
//     throw error(500, 'Could not load data for param values.');
//   }

//   return await sitemap.response({
//     origin: 'https://example.com',
//     excludeRoutePatterns: [
//       '^/dashboard.*', // i.e. routes starting with `/dashboard`
//       '.*\\[page=integer\\].*', // i.e. routes containing `[page=integer]`–e.g. `/blog/2`
//       '.*\\(authenticated\\).*', // i.e. routes within a group
//     ],
//     paramValues: {
//       // paramValues can be a 1D array of strings
//       '/blog/[slug]': blogSlugs, // e.g. ['hello-world', 'another-post']
//       '/blog/tag/[tag]': blogTags, // e.g. ['red', 'green', 'blue']

//       // Or a 2D array of strings
//       '/campsites/[country]/[state]': [
//         ['usa', 'new-york'],
//         ['usa', 'california'],
//         ['canada', 'toronto'],
//       ],

//       // Or an array of ParamValue objects
//       '/athlete-rankings/[country]/[state]': [
//         {
//           values: ['usa', 'new-york'], // required
//           lastmod: '2025-01-01T00:00:00Z', // optional
//           changefreq: 'daily', // optional
//           priority: 0.5, // optional
//         },
//         {
//           values: ['usa', 'california'],
//           lastmod: '2025-01-01T00:00:00Z',
//           changefreq: 'daily',
//           priority: 0.5,
//         },
//       ],
//     },
//     headers: {
//       'custom-header': 'foo', // case insensitive; xml content type & 1h CDN cache by default
//     },
//     additionalPaths: [
//       '/foo.pdf', // for example, to a file in your static dir
//     ],
//     defaultChangefreq: 'daily',
//     defaultPriority: 0.7,
//     sort: 'alpha', // default is false; 'alpha' sorts all paths alphabetically.
//     processPaths: (paths: sitemap.PathObj[]) => {
//       // Optional callback to allow arbitrary processing of your path objects. See the
//       // processPaths() section of the README.
//       return paths;
//     },
//   });
// };