export const name="heading-2";
export const id="dl_5ca53fae7919489c9d80";
export const url=new URL("../icons/text-editing/headings-fonts/heading-2/heading-2.svg?v=2ed088180e398cd4dc235d5ebef4bdf259a5104541d8aa8636959470fc19160e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
