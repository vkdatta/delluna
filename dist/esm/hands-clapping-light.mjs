export const name="hands-clapping-light";
export const id="dl_0608f23a3fb04ad0abf4";
export const url=new URL("../icons/people/hands-gestures/hands-clapping/hands-clapping-light.svg?v=010ba41ee8e06f2464d3b4e2feb48a833984266a9e78508d8fc15b74f088dd1d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
