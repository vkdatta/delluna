export const name="contrast-square-fill";
export const id="dl_a325309bb34978bc8067";
export const url=new URL("../icons/ui/display-theme/contrast-square/contrast-square-fill.svg?v=92c99cb179da94960bbff5eca4178a49ef010d885d6fc1e180ca82e34fda82f0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
