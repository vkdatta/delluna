export const name="move-right";
export const id="dl_7ef437b3ae824d16886e";
export const url=new URL("../icons/arrows/move-resize/move-right/move-right.svg?v=100207e55290e4e84fd91e725244467bcb150b7d3659edc3fbaf58d646aba864",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
