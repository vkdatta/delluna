export const name="nest-cam-wall-mount-fill";
export const id="dl_d881c8a8656471617d83";
export const url=new URL("../icons/smart-home/nest-devices/nest-cam-wall-mount/nest-cam-wall-mount-fill.svg?v=9cd762ded4790888585e7bb53fed0c34fadc448742edcdf0663db0180e5bbedf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
