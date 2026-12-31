export const name="broom-light";
export const id="dl_88b8a3a6d5964505b7d8";
export const url=new URL("../icons/smart-home/appliances-kitchen/broom/broom-light.svg?v=ae9a65d4af720d74a5e3e0f6204292ec6d3a9e5bd6adf7ebec901e5b345c160e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
