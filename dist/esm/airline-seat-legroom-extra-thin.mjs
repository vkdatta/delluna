export const name="airline-seat-legroom-extra-thin";
export const id="dl_3431dafc89bf4e4abe4e";
export const url=new URL("../icons/icons/airline-seat-legroom-extra/airline-seat-legroom-extra-thin.svg?v=ad217678c2848f256f009b9695dabc27f972552539a7d19fbd5fafc49f1bb99c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
