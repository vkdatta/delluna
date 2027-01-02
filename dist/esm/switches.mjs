export const name="switches";
export const id="dl_db8fc9a8dc7a4f5caabe";
export const url=new URL("../icons/ui/layout-panels/switches/switches.svg?v=761775c2a47957e37e28543a2f0a1379c0161b24f76a9c30e830fff12428993f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
