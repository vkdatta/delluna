export const name="flag-circle-fill";
export const id="dl_c2a843e6a34687d56348";
export const url=new URL("../icons/symbols/flags-signs/flag-circle/flag-circle-fill.svg?v=cb824a00b89b3ccc8aac6059202cad7185b42dbe5d26dabd1c14894f1330dad4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
