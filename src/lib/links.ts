/** Own routes stay in place; only real external links get a new tab. */
export function newTabProps(url: string): { target?: "_blank"; rel?: "noreferrer" } {
  const external = !url.startsWith("/") && !url.startsWith("mailto:");
  return external ? { target: "_blank", rel: "noreferrer" } : {};
}
