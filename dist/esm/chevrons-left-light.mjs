export const name="chevrons-left-light";
export const id="dl_94b4895255ce48c4843e";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left/chevrons-left-light.svg?v=6bc5572ffb6140c8feae74096358b262d5b1e65c1556cfa52d08bb2cf6bc67bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
