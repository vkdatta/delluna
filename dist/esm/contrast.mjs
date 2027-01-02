export const name="contrast";
export const id="dl_cd2b6f3a0b73975cd485";
export const url=new URL("../icons/ui/display-theme/contrast/contrast.svg?v=fdbfc7cc8fc2bbab5396677e9d81387a3547f7ac57f627aa39e9cf9502f6c019",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
