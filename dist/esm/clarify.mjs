export const name="clarify";
export const id="dl_2fcd8333812ef67f025c";
export const url=new URL("../icons/ui/status-alerts/clarify/clarify.svg?v=d5befe859919a834ee88288876da2978907a1ab8a4de9c2d6b5d03dd7aca1a42",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
