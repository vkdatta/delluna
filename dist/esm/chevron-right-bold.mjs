export const name="chevron-right-bold";
export const id="dl_c5bd795e67d849d6abaf";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-right/chevron-right-bold.svg?v=d60f44902ea130c06b305577ceb16a478ead0d007f53cf59cef47af7818bf58e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
