export const name="highlight";
export const id="dl_9f8eaf80e47e89a5538a";
export const url=new URL("../icons/text-editing/formatting/highlight/highlight.svg?v=42a79f5e0a1aa63068bac8fd2c43db8e7d08fa4189014f6b8f65a34955bda2c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
