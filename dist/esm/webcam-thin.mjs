export const name="webcam-thin";
export const id="dl_27311eaf5d2688b05bfb";
export const url=new URL("../icons/media/video-cinema/webcam/webcam-thin.svg?v=3cdb84ce1f19d8278767ded6aa4c38e9bf909cfc3d15814aab77596a6aca908d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
