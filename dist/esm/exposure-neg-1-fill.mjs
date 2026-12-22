export const name="exposure-neg-1-fill";
export const id="dl_a6528f024f9b64cd4e22";
export const url=new URL("../icons/media/image-editing/exposure-neg-1/exposure-neg-1-fill.svg?v=5904e98977d23c5cb7dcb9cfef4b99d3410d46a7ce9831baf743edcd9293f98f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
