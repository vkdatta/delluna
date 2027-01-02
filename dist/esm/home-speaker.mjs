export const name="home-speaker";
export const id="dl_ead60b0cd7806a0685ad";
export const url=new URL("../icons/smart-home/nest-devices/home-speaker/home-speaker.svg?v=3867982d7867a012d906d8b175a7861ab43a138c5441ff3fc91e565923e08aa4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
