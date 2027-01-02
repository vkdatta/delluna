export const name="change-history";
export const id="dl_35d3773fa2ccef2ba3e8";
export const url=new URL("../icons/shapes/basic-shapes/change-history/change-history.svg?v=bb635f98d4467d230545e227a55755390bf7622fd4fa26ab6d0f0228e4eb2faa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
