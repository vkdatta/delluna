export const name="cylinder-fill";
export const id="dl_1c4f630cf15d44a0ad55";
export const url=new URL("../icons/shapes/basic-shapes/cylinder/cylinder-fill.svg?v=428ba789abf1b6a1fa0a55895e2355b1bca295bce8b52b8ed2e2b74eb8e8ae3f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
