export const name="activity-light";
export const id="dl_765f33886ef443a48c47";
export const url=new URL("../icons/icons/activity/activity-light.svg?v=855af836e1c6c20020db259ccd4d1e472c47a4cc7987ca69bb76780cb699b6fb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
