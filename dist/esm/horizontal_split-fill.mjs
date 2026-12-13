export const name="horizontal_split-fill";
export const id="dl_eea8ce4404589d1b45e2";
export const url=new URL("../icons/ui/layout-panels/horizontal_split/horizontal_split-fill.svg?v=dce46b382ca20847e77f4fb4a35a92ac17dde69dbce28b747b7ba7b5e9dacdcf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
