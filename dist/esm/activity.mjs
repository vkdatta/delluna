export const name="activity";
export const id="dl_48d533dc4f5e41528e99";
export const url=new URL("../icons/icons/activity/activity.svg?v=d2466f9e3f2900b1185e98cee72152fe8a4fdc7379503a0c59fffe71329ea779",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
