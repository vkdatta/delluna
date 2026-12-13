export const name="list-bullets-fill";
export const id="dl_4a1a69278169409a8da3";
export const url=new URL("../icons/text-editing/lists/list-bullets/list-bullets-fill.svg?v=94c390559d409fa0d6f99733b940159d908735cb8fef1214b173dcca568ee7a6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
