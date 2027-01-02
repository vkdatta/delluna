export const name="convert-to-text";
export const id="dl_c8787cd44b99d48855ae";
export const url=new URL("../icons/text-editing/headings-fonts/convert-to-text/convert-to-text.svg?v=99c3ca3a611a86e9269c2e165e6366731f3bac5375b0a74cc5015e7152d9afca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
