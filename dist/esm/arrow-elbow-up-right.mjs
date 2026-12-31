export const name="arrow-elbow-up-right";
export const id="dl_f1b6d6955ec444adb7e6";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-up-right/arrow-elbow-up-right.svg?v=280b5a136e34167ef0f9451c7a14dd0d8b72053f740e8428c4de18848d8590ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
