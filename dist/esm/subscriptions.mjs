export const name="subscriptions";
export const id="dl_df193aed630af8b65212";
export const url=new URL("../icons/media/video-cinema/subscriptions/subscriptions.svg?v=8e2e1a860945bbc78dab5d222afe202fb9854af2739d6e0fffffcc551f847a82",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
