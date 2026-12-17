export const name="lock-simple-open";
export const id="dl_4f1c9c9da0d042638806";
export const url=new URL("../icons/security/locks/lock-simple-open/lock-simple-open.svg?v=55c3dcdb0db66b65f4afab5ead515b0db381aecfbac9f61ec1e2691d83cc5330",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
