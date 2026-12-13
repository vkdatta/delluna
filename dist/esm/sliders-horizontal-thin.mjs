export const name="sliders-horizontal-thin";
export const id="dl_9ed382c1f9412aadee6b";
export const url=new URL("../icons/ui/selection-controls/sliders-horizontal/sliders-horizontal-thin.svg?v=b47c4d16c4052fb34c76fed86ef1d62095ce43f62cfd6ed82a0b01b3bdb7ba12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
