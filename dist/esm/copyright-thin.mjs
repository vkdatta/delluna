export const name="copyright-thin";
export const id="dl_a6850129784347318a72";
export const url=new URL("../icons/symbols/flags-signs/copyright/copyright-thin.svg?v=058f074326d59c4f4d03247d31da780611dc4b949ee657e8ca5baeb2b6a0e63d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
