export const name="circle-cross";
export const id="dl_f52b2ef0976cef7a15ba";
export const url=new URL("../icons/symbols/flags-signs/circle-cross/circle-cross.svg?v=468dc521375a6796fe9d969bcf06730b3009db5eec67830fc8b1e2152498aebc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
