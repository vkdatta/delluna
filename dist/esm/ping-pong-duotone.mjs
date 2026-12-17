export const name="ping-pong-duotone";
export const id="dl_43c5b2428ac740c0930d";
export const url=new URL("../icons/leisure/sports/ping-pong/ping-pong-duotone.svg?v=a6222294ce07a752df449045372e3f0e95312d9e79b399b5533f7ef7693bad21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
