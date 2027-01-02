export const name="video-stable-fill";
export const id="dl_840f1dedac7562b299cd";
export const url=new URL("../icons/media/video-cinema/video-stable/video-stable-fill.svg?v=bf8b390b3ed0100ad449f3383347c7c895f0a62ef36c1e3010a1a285988a6f9d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
