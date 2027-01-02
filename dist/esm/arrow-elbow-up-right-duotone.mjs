export const name="arrow-elbow-up-right-duotone";
export const id="dl_4a0e2d4bf3374efe9cb5";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-right/arrow-elbow-up-right-duotone.svg?v=d29428305b58b28ae1a3432bc0ad4c97f379bd15658181fe893af3c518794291",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
