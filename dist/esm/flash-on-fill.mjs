export const name="flash-on-fill";
export const id="dl_900af38f4a076133a656";
export const url=new URL("../icons/media/photography-camera/flash-on/flash-on-fill.svg?v=efd7d1be28e71aa1e85bbd960e9dc471106f56fc1a407866bde59e3ec9a51d71",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
