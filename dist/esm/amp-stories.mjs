export const name="amp-stories";
export const id="dl_88fffd875d1aa294550c";
export const url=new URL("../icons/media/video-cinema/amp-stories/amp-stories.svg?v=f53109fcccf6e1b0316e544690db1e5b7eb101e4c3cf58b3ca215cc0e61e800c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
