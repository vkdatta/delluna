export const name="scene";
export const id="dl_c8e9fb9fafe65c311d41";
export const url=new URL("../icons/media/video-cinema/scene/scene.svg?v=f86c31ebf0cc51490e73d55e432e0a628c31792892a3f8211b5e1a9eaf39ce31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
