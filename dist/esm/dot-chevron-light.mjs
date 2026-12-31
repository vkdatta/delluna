export const name="dot-chevron-light";
export const id="dl_b80fbf19cefe416b8093";
export const url=new URL("../icons/delluna-arrows-chevrons/dot-chevron/dot-chevron-light.svg?v=c764d744d6eb0b66f1ecbddfcfdf7e7d1b8eb2179a81a31e1939ae197efdf2fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
