export const name="houseboat-fill";
export const id="dl_97b559614806d71e2914";
export const url=new URL("../icons/transport/air-sea/houseboat/houseboat-fill.svg?v=aaced5b886b71cfdb5fe4b433d31985d5a3d5f2040d166c15706aad0ff843c63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
