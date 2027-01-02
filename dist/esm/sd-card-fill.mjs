export const name="sd-card-fill";
export const id="dl_1492936de04058d20833";
export const url=new URL("../icons/files-storage/databases-drives/sd-card/sd-card-fill.svg?v=44022312cd20bf677ef23d776976a47c355ae4c59978931064ed4772fd423b18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
