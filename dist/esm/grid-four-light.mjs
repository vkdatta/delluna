export const name="grid-four-light";
export const id="dl_2f6e723d9096475a8800";
export const url=new URL("../icons/text-editing/tables/grid-four/grid-four-light.svg?v=5519c90e8773bb26d680c194d97716d31fbb4be1d19162a684552aacaeda1d01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
