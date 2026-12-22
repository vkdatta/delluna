export const name="subway-walk";
export const id="dl_4b4a31da417975718c86";
export const url=new URL("../icons/transport/public-transit/subway-walk/subway-walk.svg?v=3fb05513a01b4b21e245df269799e97439a8934ced484533c6110727779d6f30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
