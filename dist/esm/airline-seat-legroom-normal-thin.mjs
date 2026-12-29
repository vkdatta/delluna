export const name="airline-seat-legroom-normal-thin";
export const id="dl_d54c135bd76449d0bed5";
export const url=new URL("../icons/icons/airline-seat-legroom-normal/airline-seat-legroom-normal-thin.svg?v=ba511dacf7bd26a81659517945370a7700c0b654f364e0c103172480984f875e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
