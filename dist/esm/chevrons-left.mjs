export const name="chevrons-left";
export const id="dl_bb40b34ea33544219b02";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-left/chevrons-left.svg?v=06e449d7950cc33085516baae9a8775e8291dc7276ed73e62373490df5233b60",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
