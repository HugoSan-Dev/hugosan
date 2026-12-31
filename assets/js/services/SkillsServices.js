import SkillsConfigs from "../config/SkillsConfig.js";
import SkillsComponents from "../components/SkillsComponent.js";


function SkillsServicesInit(){
    for (const [key, value] of Object.entries(SkillsConfigs())) {

        SkillsComponents({key,value})
    }
}

export { SkillsServicesInit }