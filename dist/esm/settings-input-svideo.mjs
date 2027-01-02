export const name="settings-input-svideo";
export const id="dl_565405d48d99a422f2d6";
export const url=new URL("../icons/ui/settings/settings-input-svideo/settings-input-svideo.svg?v=e6b07d5ef88e092de3f361b7fd18db2a289be748809cb5b525069a4eca46a3c6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
