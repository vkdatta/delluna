export const name="toc-fill";
export const id="dl_9cd33f7a764edc4e9992";
export const url=new URL("../icons/text-editing/headings-fonts/toc/toc-fill.svg?v=b8e609f8c263e677727b48c6e958c398e5b808480a82315e7739ed1c9028490f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
