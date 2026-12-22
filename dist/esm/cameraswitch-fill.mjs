export const name="cameraswitch-fill";
export const id="dl_3a4de6f78a95bdc704d4";
export const url=new URL("../icons/media/photography-camera/cameraswitch/cameraswitch-fill.svg?v=e5a2c4c9fdade6843d6b192382ae0bd1fee401be0958aa5581e7eb42d5a4dea9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
