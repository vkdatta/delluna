export const name="fit-width-fill";
export const id="dl_134627e9c24c893d2b88";
export const url=new URL("../icons/arrows/expand-collapse/fit-width/fit-width-fill.svg?v=e30078c69ee7b709621f025960616f19f788265111b16f6dc699e979b1bc2ea4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
