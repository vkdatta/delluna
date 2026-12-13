export const name="gear-six-thin";
export const id="dl_b9b2b1e7956e4ef2b0b0";
export const url=new URL("../icons/ui/settings/gear-six/gear-six-thin.svg?v=4918de2e044fb15d5431f732dbc623ef1690ad3cc5a8b4bdeb314a6b7b00ef18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
