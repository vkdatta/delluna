export const name="extension";
export const id="dl_b4b6d812687524f0b1ab";
export const url=new URL("../icons/leisure/games-toys/extension/extension.svg?v=9147ac10e6a05b64b9d5214ff062951097695340e938db76d932462db227e626",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
