export const name="refresh";
export const id="dl_f6c916e487c51cb4197d";
export const url=new URL("../icons/arrows/swap-sync/refresh/refresh.svg?v=c7d120a9231bc2ef9ec9f795f45971b3f1fea9d5ddcd82932e91ac47f331887b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
