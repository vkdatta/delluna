export const name="airlines";
export const id="dl_1246b0a0a058f76b3039";
export const url=new URL("../icons/transport/air-sea/airlines/airlines.svg?v=fe6e8e7514dbbea4292ff5557a45ca0e96e77e881daf07dd6c321f6f5c6e939f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
