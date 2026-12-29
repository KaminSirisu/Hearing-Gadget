// Same shape as the old store's article URLs
export function articlePath({ id, slug }) {
  return `/article/${id}/${slug}`;
}
