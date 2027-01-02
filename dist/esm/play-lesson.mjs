export const name="play-lesson";
export const id="dl_844e275fe994835d3ddd";
export const url=new URL("../icons/media/video-cinema/play-lesson/play-lesson.svg?v=1683f7c7a5702cd75f3710c42a39123ab36180010a26c2e6467b0460399e434d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
