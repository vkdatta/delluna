export const name="sliders-horizontal-duotone";
export const id="dl_45f7f6de67251f07437b";
export const url=new URL("../icons/ui/selection-controls/sliders-horizontal/sliders-horizontal-duotone.svg?v=76260b62780cba20278d8c45eb9107801090414b0fbb8a6b67c97860664d7237",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
