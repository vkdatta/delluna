export const name="escalator-down-light";
export const id="dl_eaaea045eb184cd3a0c6";
export const url=new URL("../icons/smart-home/doors-windows-furniture/escalator-down/escalator-down-light.svg?v=c1425209d62fb0874ba4a7a3de04418b854554a457556edf55bb43a77853e4d1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
