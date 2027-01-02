export const name="share-location-fill";
export const id="dl_75443a5c23700239d968";
export const url=new URL("../icons/communication/sharing-links/share-location/share-location-fill.svg?v=98d31f5f97bb58b6031e3ab996021f29b6c1a0c51af60bfc6d0e3cae6a5f3723",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
