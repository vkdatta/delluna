export const name="lowercase";
export const id="dl_26321b83f73cced823cb";
export const url=new URL("../icons/text-editing/headings-fonts/lowercase/lowercase.svg?v=57a2ec1fe4dfcb17623295e0ce3163b261b1920f395ee2f38070ad5fee911f07",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
