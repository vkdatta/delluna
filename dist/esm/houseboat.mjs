export const name="houseboat";
export const id="dl_163e80766bd944e00dde";
export const url=new URL("../icons/transport/air-sea/houseboat/houseboat.svg?v=fe777166e5c51711177ef9f9d603922ad2f37b4d586808e2a744b42e96c1224f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
