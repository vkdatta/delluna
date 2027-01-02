export const name="tune-fill";
export const id="dl_d25f1fc33e21b1304d5a";
export const url=new URL("../icons/ui/selection-controls/tune/tune-fill.svg?v=ea35f85732389004328bc627b7808c273d40874bad4f1c9fcb03e23105e1594d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
