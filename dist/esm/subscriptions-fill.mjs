export const name="subscriptions-fill";
export const id="dl_9d7db3380569e392500f";
export const url=new URL("../icons/media/video-cinema/subscriptions/subscriptions-fill.svg?v=099aaf5ff69524f3a2b8c743adadacf9d730688c6c3667496c07c83a5e5cf2c9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
