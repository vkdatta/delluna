export const name="list-chevrons-up-down-light";
export const id="dl_5373dfe9998949e0ba97";
export const url=new URL("../icons/delluna-arrows-chevrons/list-chevrons-up-down/list-chevrons-up-down-light.svg?v=d1b4cdd1b7f8b8cb6370641c2f735420c18a05312e495e31c16b913424f5be96",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
