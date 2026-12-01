

function ejecutarPrueba(nombre, prueba) {
    try {
        prueba();
        console.log(`OK - ${nombre}`);
    } catch (error) {
        console.error(`FALLA - ${nombre}`);
        console.error(error.message);
        process.exitCode = 1;
    }
}

module.exports = {ejecutarPrueba}