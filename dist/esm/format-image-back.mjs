export const name="format-image-back";
export const id="dl_5a568e1e85b4a11a2245";
export const url=new URL("../icons/text-editing/formatting/format-image-back/format-image-back.svg?v=050f26504b54215a6ebe483b3644c228f454cbdc85630b0eee4726d7abdfb123",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
