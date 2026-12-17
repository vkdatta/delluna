export const name="airplane-tilt-fill";
export const id="dl_b331ae7a35504804b89a";
export const url=new URL("../icons/transport/air-sea/airplane-tilt/airplane-tilt-fill.svg?v=325bd4a844a331f61f75816b37f04f3fb937a939cd7210b51ba1ea1ecdcc0b53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
