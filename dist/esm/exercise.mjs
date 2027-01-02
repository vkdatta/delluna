export const name="exercise";
export const id="dl_1bdfa472c56535fe9a5c";
export const url=new URL("../icons/health-medical/fitness-wellness/exercise/exercise.svg?v=e94164100d2a02491bf1bdd5c5be7565f6299275f36a6cbb62cf0bbf4c541e10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
