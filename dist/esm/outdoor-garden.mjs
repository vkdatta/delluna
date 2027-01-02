export const name="outdoor-garden";
export const id="dl_edb744326a4ca4db1ffc";
export const url=new URL("../icons/nature/plants-trees/outdoor-garden/outdoor-garden.svg?v=e5ba9d85826e3953a02bfaf04536c09e1ed89844c213fdd5caee79e9fb7cf2ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
