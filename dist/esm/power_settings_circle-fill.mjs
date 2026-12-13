export const name="power_settings_circle-fill";
export const id="dl_68c26f35d1c713548df4";
export const url=new URL("../icons/tools-energy/power-electricity/power_settings_circle/power_settings_circle-fill.svg?v=04e90bfbdfcbfebf522a8f93da9c09282c9198fde6984e13de1c71b417c2075b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
