export const name="motion-photos-paused";
export const id="dl_d1a4df1508c4f442127b";
export const url=new URL("../icons/media/images-gallery/motion-photos-paused/motion-photos-paused.svg?v=7fe1b72cf091c3d12b8aa81248973cd07ae02b6775d3f292886d10ac726a55a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
