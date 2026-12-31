const habilidades = document.getElementById("habilidades")

export default function SkillsComponents(data) {
    if(!habilidades) return console.warn("Error: No existe elemento : habilidades")
    const {key, value} = data
    let html = `
        <div class="habilidades">
            <div class="habilidad">
                ${value.color ? `<span class="habilidad-color ${key}"></span>` : ""}
                
                ${value.name}
            </div>
        </div>
    `
    console.log(html)
    habilidades.insertAdjacentHTML('beforeend', html)
}