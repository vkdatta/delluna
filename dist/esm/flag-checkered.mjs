export const name="flag-checkered";
export const id="dl_2ef8d77a6eaf4fc09e89";
export const url=new URL("../icons/symbols/flags-signs/flag-checkered/flag-checkered.svg?v=a3a05c236cd74899b335b4f9b66fc08504770a4f19dcfb06c7cb13efe755b6a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
