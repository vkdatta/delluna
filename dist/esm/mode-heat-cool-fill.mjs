export const name="mode-heat-cool-fill";
export const id="dl_84010059ce4c981125ef";
export const url=new URL("../icons/smart-home/climate-hvac/mode-heat-cool/mode-heat-cool-fill.svg?v=75b99667f2c05fd9ed7d9b9007e243033f766becae2deb52833d5d08c9f3ab04",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
