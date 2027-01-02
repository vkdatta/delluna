export const name="chevrons-right-thin";
export const id="dl_6bf5517c7bb2433c9c10";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-right/chevrons-right-thin.svg?v=f22881d36660c4b34f0b1bc1888df4ed9efc5c29cd602dc6512966066bf5845c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
