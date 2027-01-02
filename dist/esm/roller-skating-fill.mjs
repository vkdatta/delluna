export const name="roller-skating-fill";
export const id="dl_4cdad1d76d2f814e6a29";
export const url=new URL("../icons/leisure/sports/roller-skating/roller-skating-fill.svg?v=da17b902aba8002631c789a91178fa7faa5bd5bb0f71633d53d246410b840b83",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
