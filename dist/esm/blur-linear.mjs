export const name="blur-linear";
export const id="dl_e7df32815534dafcca46";
export const url=new URL("../icons/media/image-editing/blur-linear/blur-linear.svg?v=577f49c0009f93500ad040abf8773de1b82ff6b37ade9bf5061e54217e1fe3ac",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
