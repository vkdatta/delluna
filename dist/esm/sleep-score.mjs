export const name="sleep-score";
export const id="dl_55efc7f877825d66ff24";
export const url=new URL("../icons/health-medical/fitness-wellness/sleep-score/sleep-score.svg?v=4433fb1c619a7c178b8eb69255173758154a2ef115e2cf1683df774cfd716fe3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
