export const name="arrow-big-left-dash-bold";
export const id="dl_8d8484ddbeda458d8f70";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left-dash/arrow-big-left-dash-bold.svg?v=81e0e50306025678f9a3c42af838fcc49256cf407c0c6963ec998568dd7c50a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
