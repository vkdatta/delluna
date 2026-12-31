export const name="display-external-input";
export const id="dl_e9bbb36ae3e952765728";
export const url=new URL("../icons/ui/actions/display-external-input/display-external-input.svg?v=150f6633f1a8a327e21311336fb1b75ea4c9639699a3bcd82d7ddd62a2d28eda",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
