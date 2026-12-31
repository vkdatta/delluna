export const name="arrow-u-up-left";
export const id="dl_27ff4aa83ece4dadb449";
export const url=new URL("../icons/arrows/straight/arrow-u-up-left/arrow-u-up-left.svg?v=37975867f2e89f745250d3601a5674ca37883a8d79f52abcb082beba4df28df7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
