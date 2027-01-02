export const name="settings-accessibility-fill";
export const id="dl_c1e63f9cf3d5fe243221";
export const url=new URL("../icons/ui/settings/settings-accessibility/settings-accessibility-fill.svg?v=33345ef5cdb10d0674c47b2e46489fe3f65332efbf6bffb96f5547ca2fc4057b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
