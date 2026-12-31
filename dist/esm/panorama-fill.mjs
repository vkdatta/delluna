export const name="panorama-fill";
export const id="dl_8f4984984f4941eab545";
export const url=new URL("../icons/media/images-gallery/panorama/panorama-fill.svg?v=c10299598a48c775ea02317b271e254b0f045cd568cf6e72e27c36caed337179",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
