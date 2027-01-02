export const name="tab-inactive";
export const id="dl_aee4c5e3605ccd1ceb66";
export const url=new URL("../icons/ui/windows-tabs/tab-inactive/tab-inactive.svg?v=110e3cc383037a12045a2c7d07abfd39661378758619a549662233959cfbda00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
