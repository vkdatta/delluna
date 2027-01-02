export const name="tv-gen";
export const id="dl_58e18d276ad3ada9a585";
export const url=new URL("../icons/media/video-cinema/tv-gen/tv-gen.svg?v=05239abe6abaa81e9707d8855923bc902988d7c7cbf07be37f134ec2e77834a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
