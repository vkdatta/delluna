export const name="test-tube-fill";
export const id="dl_36e08f52947b05f24f4f";
export const url=new URL("../icons/health-medical/science-lab/test-tube/test-tube-fill.svg?v=cf5c35008fc3f2a285e84e45fa810ccb52a0342d6f93be440f6e6bd4056f1a68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
