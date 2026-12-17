export const name="align-top-simple-thin";
export const id="dl_675fe8d7c84f4ab4a028";
export const url=new URL("../icons/ui/alignment-distribution/align-top-simple/align-top-simple-thin.svg?v=42c25c77ecc0c5255d97596326c713dd7f91e92997d235c372d49afd6e8589fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
