export const name="format-ink-highlighter";
export const id="dl_bed9f85b238c6010c38e";
export const url=new URL("../icons/text-editing/formatting/format-ink-highlighter/format-ink-highlighter.svg?v=db14def3e516ea94d0f2b11feff2427a788fef7afe48be8e73a02a84a73a759a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
