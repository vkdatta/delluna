export const name="float-portrait-2-fill";
export const id="dl_4278594fbb3186669e6c";
export const url=new URL("../icons/ui/layout-panels/float-portrait-2/float-portrait-2-fill.svg?v=c4db832b92973067beb66cf4730cc3a9cf858d9e98b3084aa8ce8c011844915a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
