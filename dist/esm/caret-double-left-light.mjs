export const name="caret-double-left-light";
export const id="dl_6c0780d00ec246c7843d";
export const url=new URL("../icons/arrows/chevrons-carets/caret-double-left/caret-double-left-light.svg?v=a2c9f842f4c3b7304eac8593c012569ccfb89f36c901dea83d8fc47a2b6437b0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
