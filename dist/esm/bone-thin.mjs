export const name="bone-thin";
export const id="dl_36c188d7ccae4f18ad98";
export const url=new URL("../icons/nature/animals-insects/bone/bone-thin.svg?v=73f7501992c3ee3ef07e09fb62e7d053673fcb03901e097debd487c146bb1a66",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
