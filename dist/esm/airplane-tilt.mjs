export const name="airplane-tilt";
export const id="dl_a9a1fb06f8604c4b9e6a";
export const url=new URL("../icons/transport/air-sea/airplane-tilt/airplane-tilt.svg?v=502cddc0643200dc2843339c7f0fc878a768fe3a6f8874d342ed49fda923a89e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
