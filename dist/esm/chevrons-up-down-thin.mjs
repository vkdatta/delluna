export const name="chevrons-up-down-thin";
export const id="dl_7d96381fafcf44c9acc3";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up-down/chevrons-up-down-thin.svg?v=2b2bef62fb728ea90caac7de74a58d4a1c6d3e430ad8b68f6b1456e0dd35648b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
