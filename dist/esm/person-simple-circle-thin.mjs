export const name="person-simple-circle-thin";
export const id="dl_5ac5ebbf629f4297b4b1";
export const url=new URL("../icons/people/users-accounts/person-simple-circle/person-simple-circle-thin.svg?v=540c8963ee0238ba1cdccfbedc3d72477e98292b66ac98ff24f12fa5c56253d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
