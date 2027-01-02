export const name="mode-dual-fill";
export const id="dl_e94ff40b137ad8b7d424";
export const url=new URL("../icons/ui/display-theme/mode-dual/mode-dual-fill.svg?v=271dc6745d1da550a0ddd2fe209685b28482d55c21119af75550ef54a3d46328",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
