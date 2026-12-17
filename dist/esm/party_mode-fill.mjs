export const name="party_mode-fill";
export const id="dl_a0b166f6e2818276be42";
export const url=new URL("../icons/leisure/entertainment-celebration/party_mode/party_mode-fill.svg?v=42c2230c5d9d098a840343cabb393139d92cb362070e6867354e5708e40e706b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
