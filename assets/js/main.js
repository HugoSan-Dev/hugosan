import { showMainNavegation } from "./services/ShowComponents.js";
import { SkillsServicesInit } from "./services/skillsServices.js";

window.document.addEventListener('DOMContentLoaded', () => {
    showMainNavegation()
    SkillsServicesInit()
})