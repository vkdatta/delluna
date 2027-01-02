export const name="vertical-split";
export const id="dl_db5412865d6e07c216ec";
export const url=new URL("../icons/ui/layout-panels/vertical-split/vertical-split.svg?v=12a6bc6a340cd43706dd71d903416891ddf61fca5a565b96df0f608207b84177",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
