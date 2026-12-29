export const name="airline-seat-legroom-extra-duotone";
export const id="dl_9c25bf631e594fa7a59c";
export const url=new URL("../icons/icons/airline-seat-legroom-extra/airline-seat-legroom-extra-duotone.svg?v=12bcede8a462a0d38d217b18d46ddd4e0a7d6205719a50e5c3fa612c90310d48",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
