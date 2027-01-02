export const name="valve-fill";
export const id="dl_c3cc8ba230dd71ef1a22";
export const url=new URL("../icons/tools-energy/hand-tools/valve/valve-fill.svg?v=a88789b5e0b2c9ab08287ca2ec1c21aa847454e55a102ad2aa19d9283d6a5825",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
