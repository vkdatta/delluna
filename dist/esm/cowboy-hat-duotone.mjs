export const name="cowboy-hat-duotone";
export const id="dl_f3c652af06214b0fba06";
export const url=new URL("../icons/leisure/fashion/cowboy-hat/cowboy-hat-duotone.svg?v=a3de69a5c6fa4432b481a23991b696ffa0c815bca287f1a955754bf11b8cae52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
