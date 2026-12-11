import { renderToString } from 'react-dom/server';
import { HelmetProvider } from 'react-helmet-async';
import App from './app/App';

export async function prerender(data: { url: string }) {
  const url = data.url || '/';

  const helmetContext: Record<string, any> = {};

  const app = (
    <HelmetProvider context={helmetContext}>
      <App initialUrl={url} />
    </HelmetProvider>
  );

  const renderedHtml = renderToString(app);

  const helmet = helmetContext.helmet;
  console.log(
    'HELMET SCRIPT:',
    helmet?.script?.toString?.()
  );

  // Extract plain title text.
  let title = '';

  if (helmet?.title) {
    const titleHtml = helmet.title.toString();

    const match = titleHtml.match(
      /<title[^>]*>([\s\S]*?)<\/title>/i
    );

    if (match) {
      title = match[1]
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
    }
  }

  const elements = new Set<any>();

  // Convert Helmet components to prerender-plugin elements.
  const addHelmetElements = (
    component: any,
    type: string
  ) => {
    if (!component) return;

    const rendered = component.toComponent();

    const items = Array.isArray(rendered)
      ? rendered
      : [rendered];

    items.forEach((element: any) => {
      if (!element?.props) return;

      const props: Record<string, string> = {};

      Object.entries(element.props).forEach(
        ([key, value]) => {
          // The prerender plugin expects string attributes.
          if (
            value === null ||
            value === undefined ||
            typeof value === 'function'
          ) {
            return;
          }

          if (key === 'children') {
            return;
          }

          if (
            typeof value === 'string' ||
            typeof value === 'number' ||
            typeof value === 'boolean'
          ) {
            props[key] = String(value);
          } else {
            // Convert any remaining object/array value
            // into a string instead of passing the object
            // to vite-prerender-plugin.
            try {
              props[key] = JSON.stringify(value);
            } catch {
              props[key] = String(value);
            }
          }
        }
      );

      elements.add({
        type,
        props,
      });
    });
  };

  addHelmetElements(helmet?.meta, 'meta');
  addHelmetElements(helmet?.link, 'link');

// Preserve JSON-LD scripts.
if (helmet?.script) {
  const scriptHtml = helmet.script.toString();

  const scriptRegex =
    /<script\s+([^>]*)>([\s\S]*?)<\/script>/gi;

  let match: RegExpExecArray | null;

  while ((match = scriptRegex.exec(scriptHtml)) !== null) {
    const attributeString = match[1];
    const scriptContent = match[2];

    const props: Record<string, string> = {};

    const attributeRegex =
      /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

    let attributeMatch: RegExpExecArray | null;

    while (
      (attributeMatch = attributeRegex.exec(attributeString)) !== null
    ) {
      const name = attributeMatch[1];
      const value =
        attributeMatch[2] ?? attributeMatch[3] ?? '';

      props[name] = value;
    }

    elements.add({
      type: 'script',
      props,
      children: scriptContent,
    });
  }
}

  // Remove head elements from the rendered body.
  const html = renderedHtml
    .replace(/<title[\s\S]*?<\/title>/gi, '')
    .replace(/<meta\s+[^>]*?\/?>/gi, '')
    .replace(/<link\s+[^>]*?\/?>/gi, '')
    .replace(
      /<script\s+[^>]*?>[\s\S]*?<\/script>/gi,
      ''
    );

  return {
    html,

    head: {
      title,
      elements,
    },
  };
}
// import React from 'react';
// import { renderToString } from 'react-dom/server';
// import { HelmetProvider } from 'react-helmet-async';
// import App from './app/App';

// export async function prerender(data: { url: string }) {
//   const url = data.url || '/';

//   const helmetContext: Record<string, any> = {};

//   const app = (
//     <HelmetProvider context={helmetContext}>
//       <App initialUrl={url} />
//     </HelmetProvider>
//   );

//   const renderedHtml = renderToString(app);

//   const helmet = helmetContext.helmet;

//   // Extract the plain title text.
//   let title = '';

//   if (helmet?.title) {
//     const titleHtml = helmet.title.toString();

//     const match = titleHtml.match(
//       /<title[^>]*>([\s\S]*?)<\/title>/i
//     );

//     if (match) {
//       title = match[1]
//         .replace(/&amp;/g, '&')
//         .replace(/&lt;/g, '<')
//         .replace(/&gt;/g, '>')
//         .replace(/&quot;/g, '"')
//         .replace(/&#39;/g, "'");
//     }
//   }

//   // Convert Helmet elements into the format expected
//   // by vite-prerender-plugin.
//   const elements = new Set<any>();

//   const addHelmetElements = (
//   component: any,
//   type: string
// ) => {
//   if (!component) return;

//   const rendered = component.toComponent();

//   if (!Array.isArray(rendered)) {
//     return;
//   }

//   rendered.forEach((element: any) => {
//     if (!element?.props) return;

//     const props: Record<string, any> = {};

//     Object.entries(element.props).forEach(
//       ([key, value]) => {
//         // Helmet uses this internally. It should not be
//         // passed to the prerender plugin.
//         if (key === 'data-rh') {
//           return;
//         }

//         // The prerender plugin expects serializable
//         // string values for HTML attributes.
//         if (
//           typeof value === 'string' ||
//           typeof value === 'number'
//         ) {
//           props[key] = String(value);
//         } else if (typeof value === 'boolean') {
//           props[key] = String(value);
//         } else if (value !== null && value !== undefined) {
//           props[key] = value;
//         }
//       }
//     );

//     elements.add({
//       type,
//       props,
//     });
//   });
// };

//   addHelmetElements(helmet?.meta, 'meta');
//   addHelmetElements(helmet?.link, 'link');
//   addHelmetElements(helmet?.script, 'script');

//   // Remove head elements from the body HTML.
//   const html = renderedHtml
//     .replace(/<title[\s\S]*?<\/title>/gi, '')
//     .replace(/<meta\s+[^>]*?\/?>/gi, '')
//     .replace(/<link\s+[^>]*?\/?>/gi, '')
//     .replace(
//       /<script\s+[^>]*?>[\s\S]*?<\/script>/gi,
//       ''
//     );

//   return {
//     html,

//     head: {
//       title,
//       elements,
//     },
//   };
// }
// import React from 'react';
// import { renderToString } from 'react-dom/server';
// import { HelmetProvider } from 'react-helmet-async';
// import App from './app/App';

// export async function prerender(data: { url: string }) {
//   const url = data.url || '/';

//   // Helmet needs a per-render context when using React 18 SSR.
//   const helmetContext: Record<string, any> = {};

//   const app = (
//     <HelmetProvider context={helmetContext}>
//       <App initialUrl={url} />
//     </HelmetProvider>
//   );

//   const renderedHtml = renderToString(app);

//   const helmet = helmetContext.helmet;

//   // Helmet metadata is extracted separately from the page body.
//   const title = helmet?.title?.toString?.() || '';

//   const metaHtml = helmet?.meta?.toString?.() || '';
//   const linkHtml = helmet?.link?.toString?.() || '';
//   const scriptHtml = helmet?.script?.toString?.() || '';

//   // Convert Helmet-generated HTML into the structure expected
//   // by vite-prerender-plugin.
//   const elements = new Set<any>();

//   const parseTags = (html: string, tagName: string) => {
//     const regex = new RegExp(`<${tagName}\\s+([^>]*?)\\/?>`, 'gi');
//     let match: RegExpExecArray | null;

//     while ((match = regex.exec(html)) !== null) {
//       const props: Record<string, string> = {};
//       const attributeString = match[1];

//       const attributeRegex =
//         /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

//       let attributeMatch: RegExpExecArray | null;

//       while (
//         (attributeMatch = attributeRegex.exec(attributeString)) !== null
//       ) {
//         const name = attributeMatch[1];
//         const value =
//           attributeMatch[2] ?? attributeMatch[3] ?? '';

//         props[name] = value;
//       }

//       if (Object.keys(props).length > 0) {
//         elements.add({
//           type: tagName,
//           props,
//         });
//       }
//     }
//   };

//   parseTags(metaHtml, 'meta');
//   parseTags(linkHtml, 'link');
//   parseTags(scriptHtml, 'script');

//   // Helmet's title is handled separately by vite-prerender-plugin.
//   // Remove Helmet-generated head tags from the body HTML.
//   const html = renderedHtml
//     .replace(/<title[\s\S]*?<\/title>/gi, '')
//     .replace(/<meta\s+[^>]*?\/?>/gi, '')
//     .replace(/<link\s+[^>]*?\/?>/gi, '')
//     .replace(/<script\s+[^>]*?>[\s\S]*?<\/script>/gi, '');

//   return {
//     html,

//     head: {
//       title,
//       elements,
//     },
//   };
// }
// // import React from 'react';
// // import { renderToString } from 'react-dom/server';
// // import { HelmetProvider } from 'react-helmet-async';
// // import App from './app/App';

// // export async function prerender(data: { url: string }) {
// //   const url = data.url || '/';

// //   const helmetContext: any = {};

// //   const html = renderToString(
// //     <HelmetProvider context={helmetContext}>
// //       <App initialUrl={url} />
// //     </HelmetProvider>
// //   );

// //   const helmet = helmetContext.helmet;

// //   return {
// //     html,

// //     head: {
// //       title: helmet.title?.toString() || '',
// //       elements: [
// //         ...(helmet.meta?.toComponent() || []),
// //         ...(helmet.link?.toComponent() || []),
// //         ...(helmet.script?.toComponent() || []),
// //       ],
// //     },
// //   };
// // }
// // import React from 'react';
// // import { renderToString } from 'react-dom/server';
// // import App from './app/App';

// // function extractHeadElements(html: string) {
// //   const elements = new Set<any>();

// //   // Extract <title>
// //   const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
// //   const title = titleMatch ? titleMatch[1] : '';

// //   // Extract meta tags
// //   const metaRegex = /<meta\s+([^>]*?)\/?>/gi;
// //   let match: RegExpExecArray | null;

// //   while ((match = metaRegex.exec(html)) !== null) {
// //     const attrs = parseAttributes(match[1]);

// //     if (Object.keys(attrs).length > 0) {
// //       elements.add({
// //         type: 'meta',
// //         props: attrs,
// //       });
// //     }
// //   }

// //   // Extract canonical / other link tags
// //   const linkRegex = /<link\s+([^>]*?)\/?>/gi;

// //   while ((match = linkRegex.exec(html)) !== null) {
// //     const attrs = parseAttributes(match[1]);

// //     if (Object.keys(attrs).length > 0) {
// //       elements.add({
// //         type: 'link',
// //         props: attrs,
// //       });
// //     }
// //   }

// //   return {
// //     title,
// //     elements,
// //   };
// // }

// // function parseAttributes(attributeString: string) {
// //   const attributes: Record<string, string> = {};

// //   const attributeRegex =
// //     /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;

// //   let match: RegExpExecArray | null;

// //   while ((match = attributeRegex.exec(attributeString)) !== null) {
// //     const name = match[1];
// //     const value = match[2] ?? match[3] ?? '';

// //     attributes[name] = value;
// //   }

// //   return attributes;
// // }

// // export async function prerender(data: { url: string }) {
// //   const url = data.url || '/';

// //   const renderedHtml = renderToString(
// //     <App initialUrl={url} />
// //   );

// //   const { title, elements } =
// //     extractHeadElements(renderedHtml);

// //   // Remove head elements from the rendered body HTML.
// //   const html = renderedHtml
// //     .replace(/<title>[\s\S]*?<\/title>/gi, '')
// //     .replace(/<meta\s+[^>]*?\/?>/gi, '')
// //     .replace(/<link\s+[^>]*?\/?>/gi, '');

// //   return {
// //     html,

// //     head: {
// //       title,
// //       elements,
// //     },
// //   };
// // }
