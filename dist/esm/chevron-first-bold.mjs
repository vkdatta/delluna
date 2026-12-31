export const name="chevron-first-bold";
export const id="dl_024daa7343da4b259f89";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-first/chevron-first-bold.svg?v=63c64eea2240afc57a2c41b992bb7067307c1339ec0fb52a9ec94645a53228cd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
