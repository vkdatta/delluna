export const name="chevron-right-light";
export const id="dl_0cd384d1bfd843dcbaca";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-right/chevron-right-light.svg?v=08708341be2bfb2084d86b56976c0117fcf9179d8d3ac1bb39709e67e5b530d9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
