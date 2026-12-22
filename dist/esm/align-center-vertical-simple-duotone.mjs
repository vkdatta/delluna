export const name="align-center-vertical-simple-duotone";
export const id="dl_c4f090d52e69405eb1a0";
export const url=new URL("../icons/ui/alignment-distribution/align-center-vertical-simple/align-center-vertical-simple-duotone.svg?v=5f704fe2b23afb92bfa855ea8699ede75ebb5de9110721989270950835ef5d42",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
