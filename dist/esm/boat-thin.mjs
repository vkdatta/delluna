export const name="boat-thin";
export const id="dl_b024fc8772ae4550a1cb";
export const url=new URL("../icons/transport/air-sea/boat/boat-thin.svg?v=517d6bb6b7279847d4c706b61bd8c5c7acc7b3e9cba9ece13b27d9c9cd6e174d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
