export const name="display-settings-fill";
export const id="dl_171efa52f2e33e0ec627";
export const url=new URL("../icons/ui/settings/display-settings/display-settings-fill.svg?v=ada3b22455400942149b466c83e6cc934c29272e847d6052f2fd6ffdaef96fb2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
