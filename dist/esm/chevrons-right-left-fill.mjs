export const name="chevrons-right-left-fill";
export const id="dl_0d967389b6634614bb45";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right-left/chevrons-right-left-fill.svg?v=1e5d20fc42e6247251a6ccf7b542f3ac1e81542f9b3d009d65947906dd73a333",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
