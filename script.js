function save() {
    // 1. Obtener los valores del formulario
    const name1Input = document.getElementById("name1");
    const name2Input = document.getElementById("name2");
    const cpfInput = document.getElementById("cpf");
    const ageInput = document.getElementById("age");
    const mailInput = document.getElementById("mail");
    const sexInput = document.getElementById("sex");
    const errorBox = document.getElementById("error-message");

    // Limpiar alertas y errores previos
    errorBox.style.display = "none";
    errorBox.textContent = "";

    const name1 = name1Input.value.trim();
    const name2 = name2Input.value.trim();
    const cpf = cpfInput.value.trim();
    const age = ageInput.value.trim();
    const mail = mailInput.value.trim();
    const sex = sexInput.value;

    // 2. Validación de todos los campos obligatorios (incluyendo CPF)
    if (!name1 || !name2 || !cpf || !age || !mail) {
        errorBox.textContent = "⚠️ Por favor, completa todos los campos del formulario (incluyendo el CPF).";
        errorBox.style.display = "block";
        return;
    }

    // 3. Dar formato al contenido descargable
    const content = `--- REGISTRO DE INSCRIPCIÓN ---
    Nombre: ${name1}
    Apellido: ${name2}
    CPF: ${cpf}
    Edad: ${age}
    Correo Electrónico: ${mail}
    Sexo: ${sex}
    Fecha de registro: ${new Date().toLocaleString()}
    -------------------------------`;

    // 4. Crear archivo Blob y ejecutar la descarga
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(blob);
    enlace.download = `inscripcion_${name1.toLowerCase().trim()}.txt`;

    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(enlace.href);
}