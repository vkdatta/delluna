export const name="switch-right";
export const id="dl_e5d40cf68914761fb245";
export const url=new URL("../icons/ui/selection-controls/switch-right/switch-right.svg?v=19133659dcd284f53b1d55bfafa968432a038c064bed762133c197a0acf8ba27",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
