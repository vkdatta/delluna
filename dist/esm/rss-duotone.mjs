export const name="rss-duotone";
export const id="dl_429a8a8ef95c4678ab91";
export const url=new URL("../icons/mobile/connectivity/rss/rss-duotone.svg?v=07a6620c644b519c31e960b2c7deb8877fd3a123c398b3e560ab03683752b1c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
