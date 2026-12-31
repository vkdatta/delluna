export const name="arrow-elbow-right-up-bold";
export const id="dl_83bf2571820f44d09f6d";
export const url=new URL("../icons/delluna-arrows-chevrons/arrow-elbow-right-up/arrow-elbow-right-up-bold.svg?v=b1599f66e8601d7109b76ac9fab009921c930c11f711828f839131c775753860",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
