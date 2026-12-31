import { showMainNavegation } from "./services/ShowComponents.js";
import { SkillsServicesInit } from "./services/SkillsServices.js";

window.document.addEventListener('DOMContentLoaded', () => {
    showMainNavegation()
    SkillsServicesInit()
})