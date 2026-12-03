// Cada registro guarda la pregunta, sus opciones, la respuesta correcta y su tema.
const questions = [
    ["Cuando te cepillas, ¿qué ayuda a ahorrar agua?", ["Dejar la llave abierta", "Cerrar la llave mientras te cepillas", "Abrir el agua caliente", "Cepillarte a toda prisa"], 1, "cepillado"], // Pregunta sobre el cepillado.
    ["Si ves una llave que gotea, ¿qué puedes hacer?", ["No hacerle caso", "Esperar a que deje de gotear", "Avisar para que la arreglen", "Poner un vaso debajo"], 2, "fugas"], // Pregunta sobre las fugas.
    ["¿Cuándo conviene regar las plantas?", ["Al mediodía", "Por la mañana o al anochecer", "Mientras está lloviendo", "A cualquier hora"], 1, "riego"], // Pregunta sobre el riego.
    ["¿Qué ayuda a gastar menos agua en la ducha?", ["Dejar la llave abierta", "Bañarse por más tiempo", "Usar un cabezal que ahorre agua", "Abrir más la llave"], 2, "baño"], // Pregunta sobre ahorro en el baño.
    ["¿Qué no deberías tirar por el desagüe?", ["Agua limpia", "Aceite y productos químicos", "Agua de lluvia", "Agua para regar"], 1, "contaminación"], // Pregunta sobre contaminación.
    ["Si te sobra agua de lavar verduras, ¿qué puedes hacer?", ["Beberla", "Tirarla al drenaje", "Usarla para regar las plantas", "Mezclarla con jabón"], 2, "reutilización"], // Pregunta sobre reutilización.
    ["¿Para qué sirve cerrar bien las llaves?", ["Para que no goteen y no se desperdicie agua", "Para que salga más agua", "Para que la casa tenga más presión", "No sirve para nada"], 0, "llaves"], // Pregunta sobre las llaves.
    ["¿Cuándo conviene poner la lavadora?", ["Con una sola prenda", "Cuando tengas suficiente ropa para llenarla", "Cada vez que encuentres una prenda", "Con el nivel de agua al máximo"], 1, "ropa"], // Pregunta sobre el lavado de ropa.
    ["¿Cómo puedes ayudar a cuidar ríos y lagos?", ["Tirando basura cerca", "Usando menos agua y no tirando basura", "Lavando cosas junto al río", "Dejando la llave abierta"], 1, "ríos"], // Pregunta sobre fuentes de agua.
    ["¿Cómo puedes revisar si hay una fuga que no ves?", ["Mirando el medidor de agua", "Abriendo todas las llaves", "Llenando cubetas", "Ignorando las manchas húmedas"], 0, "fugas"], // Pregunta sobre detección de fugas.
    ["¿Una gotera pequeña puede desperdiciar mucha agua?", ["No, nunca", "Solo desperdicia un poquito", "Sí, con el tiempo puede desperdiciar bastante", "Solo desperdicia agua de lluvia"], 2, "fugas"], // Pregunta sobre el desperdicio por fugas.
    ["¿Cómo puedes lavar el auto usando menos agua?", ["Dejando correr la manguera", "Usando una cubeta y una esponja", "Lavándolo todos los días", "Abriendo la llave al máximo"], 1, "auto"], // Pregunta sobre lavar vehículos.
    ["¿Qué puedes hacer con el agua de enjuagar verduras?", ["Beberla", "Usarla para regar plantas", "Echarle aceite", "Tirarla por el inodoro"], 1, "reutilización"], // Pregunta sobre reutilizar agua de cocina.
    ["¿Para qué sirve juntar agua de lluvia?", ["Para ahorrar agua potable en algunas tareas", "Para ensuciar los ríos", "Para gastar más agua", "No sirve para nada"], 0, "lluvia"], // Pregunta sobre lluvia.
    ["¿Qué puedes poner en la ducha para gastar menos agua?", ["Un cabezal ahorrador", "Una llave que no cierre", "Una manguera más larga", "Una llave que gotee"], 0, "baño"], // Pregunta sobre duchas.
    ["Al lavar los platos, ¿cuándo puedes cerrar la llave?", ["Cuando ya acabaste de lavar", "Mientras enjabonas los platos", "Nunca", "Cuando se acaba el jabón"], 1, "platos"], // Pregunta sobre lavar platos.
    ["¿Qué nivel de agua eliges para lavar la ropa?", ["El nivel más alto siempre", "El que corresponda a la cantidad de ropa", "El nivel más bajo aunque esté llena", "Siempre el mismo"], 1, "ropa"], // Pregunta sobre el nivel de agua.
    ["¿Qué puede ensuciar el agua que está bajo tierra?", ["Recoger agua de lluvia", "Tirar la basura en su lugar", "Echar químicos al suelo", "Regar las plantas"], 2, "contaminación"], // Pregunta sobre los acuíferos.
    ["¿Qué plantas suelen necesitar menos agua?", ["Las que viven en el agua", "Las plantas de la zona, acostumbradas al clima", "Todas necesitan lo mismo", "Solo el césped"], 1, "plantas"], // Pregunta sobre plantas.
    ["¿Para qué conviene guardar el agua potable?", ["Para cualquier cosa, aunque se desperdicie", "Para beber, cocinar y otras necesidades importantes", "Para dejar la llave abierta", "Para llenar piscinas sin usarlas"], 1, "agua potable"], // Pregunta sobre agua potable.
    ["¿Qué puedes hacer si el medidor sigue avanzando con las llaves cerradas?", ["Revisar si hay una fuga y pedir ayuda", "Abrir todas las llaves", "Mover las tuberías", "Echar colorante al agua"], 0, "fugas"], // Pregunta sobre revisar el medidor.
    ["¿Cómo limpias el patio gastando menos agua?", ["Barriendo antes de echar agua", "Usando la manguera por mucho tiempo", "Echando agua sin fijarte", "Usando más jabón"], 0, "patio"], // Pregunta sobre limpieza exterior.
    ["¿Qué significa volver a usar el agua?", ["Usarla otra vez para algo seguro, como regar", "Dejar la llave abierta", "Mezclarla con aceite", "Ensuciarla"], 0, "reutilización"], // Pregunta sobre reutilización.
    ["¿Qué puedes hacer para gastar menos agua al bañarte?", ["Bañarte por más tiempo", "Cerrar la llave mientras te enjabonas", "Dejar el agua corriendo", "Abrir más la llave"], 1, "baño"], // Pregunta sobre hábitos de baño.
    ["¿Dónde puedes llevar los medicamentos que ya no usas?", ["Tirarlos por el drenaje", "Arrojarlos al río", "Llevarlos a un punto de recolección", "Enterrarlos en el jardín"], 2, "contaminación"] // Pregunta sobre desechar medicamentos.
]; // Termina el banco de preguntas.
const questionsPerGame = 10; // Define cuántas preguntas tendrá cada partida.
const questionTopics = [...new Set(questions.map(question => question[3]))]; // Guarda los temas sin repetir.
const startButton = document.getElementById("startButton"); // Obtiene el botón de inicio.
const startScreen = document.getElementById("startScreen"); // Obtiene la pantalla inicial.
const questionScreen = document.getElementById("questionScreen"); // Obtiene la pantalla de preguntas.
const questionElement = document.getElementById("question"); // Obtiene el espacio del enunciado.
const optionsElement = document.getElementById("options"); // Obtiene el espacio de las opciones.
const questionNumber = document.getElementById("questionNumber"); // Obtiene el indicador de pregunta.
const progressBar = document.getElementById("progressBar"); // Obtiene la barra de avance.
const nextButton = document.getElementById("nextButton"); // Obtiene el botón para avanzar.
const backButton = document.getElementById("backButton"); // Obtiene el botón para regresar.
const resultScreen = document.getElementById("resultContainer"); // Obtiene la pantalla de resultados.
const resultTitle = document.getElementById("resultTitle"); // Obtiene el título del resultado.
const scoreElement = document.getElementById("score"); // Obtiene el texto del puntaje final.
const resultMessage = document.getElementById("resultMessage"); // Obtiene el mensaje final.
const answerReview = document.getElementById("answerReview"); // Obtiene el espacio para revisar errores.
const restartButton = document.getElementById("restartButton"); // Obtiene el botón para repetir.
const infoButton = document.getElementById("infoButton"); // Obtiene el botón de instrucciones.
const infoDialog = document.getElementById("infoDialog"); // Obtiene la ventana de instrucciones.
const closeInfoButton = document.getElementById("closeInfoButton"); // Obtiene el botón para cerrar instrucciones.
let activeQuestions = []; // Guarda las preguntas elegidas para la partida.
let answers = []; // Guarda las respuestas seleccionadas.
let currentQuestion = 0; // Guarda el índice de la pregunta actual.
let selectedAnswer = null; // Guarda el índice de la opción elegida.
function shuffle(items) { // Devuelve una copia mezclada sin alterar el banco original.
    const shuffled = [...items]; // Copia las preguntas.
    for (let i = shuffled.length - 1; i > 0; i--) { // Recorre la copia de atrás hacia adelante.
        const randomIndex = Math.floor(Math.random() * (i + 1)); // Elige un índice al azar.
        [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]]; // Intercambia posiciones.
    } // Termina de mezclar.
    return shuffled; // Entrega el orden aleatorio.
} // Termina la función para mezclar.
function getRandomQuestions() { // Elige preguntas de temas distintos para la partida.
    return shuffle(questionTopics).slice(0, questionsPerGame).map(topic => { // Mezcla los temas y toma diez.
        const topicQuestions = questions.filter(question => question[3] === topic); // Busca preguntas de ese tema.
        return topicQuestions[Math.floor(Math.random() * topicQuestions.length)]; // Escoge una pregunta al azar del tema.
    }); // Termina la selección de temas.
} // Termina la selección de preguntas.
function startQuiz() { // Reinicia y comienza una partida.
    activeQuestions = getRandomQuestions(); // Elige diez preguntas sin repetir tema.
    answers = []; // Borra las respuestas anteriores.
    currentQuestion = 0; // Regresa al primer índice.
    startScreen.hidden = true; // Oculta el inicio.
    resultScreen.hidden = true; // Oculta resultados anteriores.
    questionScreen.hidden = false; // Muestra las preguntas.
    showQuestion(); // Carga la primera pregunta.
} // Termina el inicio de partida.
function showQuestion() { // Pinta en pantalla la pregunta actual.
    const [text, options] = activeQuestions[currentQuestion]; // Separa enunciado y opciones.
    selectedAnswer = answers[currentQuestion] ?? null; // Recupera la respuesta si ya se contestó.
    nextButton.disabled = selectedAnswer === null; // Impide avanzar sin elegir opción.
    questionNumber.textContent = `Pregunta ${currentQuestion + 1} de ${activeQuestions.length}`; // Muestra el avance.
    progressBar.style.width = `${((currentQuestion + 1) / activeQuestions.length) * 100}%`; // Actualiza la barra.
    questionElement.textContent = text; // Coloca el enunciado.
    optionsElement.replaceChildren(); // Quita las opciones de la pregunta anterior.
    options.forEach((option, index) => { // Crea una opción por cada respuesta posible.
        const label = document.createElement("label"); // Crea el área pulsable de la opción.
        label.className = "option"; // Aplica el estilo de tarjeta.
        const input = document.createElement("input"); // Crea el control de selección.
        input.type = "radio"; // Permite elegir una sola opción.
        input.name = "answer"; // Agrupa las opciones de esta pregunta.
        input.checked = selectedAnswer === index; // Marca la respuesta guardada.
        input.addEventListener("change", () => { selectedAnswer = index; nextButton.disabled = false; }); // Guarda la elección y habilita avanzar.
        label.append(input, document.createTextNode(option)); // Añade control y texto a la tarjeta.
        optionsElement.append(label); // Añade la tarjeta a la pantalla.
    }); // Termina de crear opciones.
    nextButton.textContent = currentQuestion === activeQuestions.length - 1 ? "Ver resultado" : "Siguiente"; // Cambia el texto en la última pregunta.
} // Termina la función que muestra preguntas.
function nextQuestion() { // Guarda la respuesta y avanza o muestra el resultado.
    if (selectedAnswer === null) return; // No avanza mientras no se elija opción.
    answers[currentQuestion] = selectedAnswer; // Guarda la opción seleccionada.
    currentQuestion++; // Avanza al siguiente índice.
    if (currentQuestion < activeQuestions.length) showQuestion(); // Muestra otra pregunta si quedan.
    else showResult(); // Muestra el puntaje al terminar.
} // Termina el avance.
function goBack() { // Regresa una pregunta o vuelve al inicio.
    if (currentQuestion > 0) { currentQuestion--; showQuestion(); return; } // Regresa a la pregunta anterior.
    questionScreen.hidden = true; // Oculta las preguntas si está al inicio de la ronda.
    startScreen.hidden = false; // Vuelve a mostrar la pantalla inicial.
} // Termina el retroceso.
function showResult() { // Calcula y muestra el resultado final.
    const score = activeQuestions.filter((item, index) => answers[index] === item[2]).length; // Cuenta las respuestas correctas.
    const percentage = score / activeQuestions.length * 100; // Convierte los aciertos a porcentaje.
    questionScreen.hidden = true; // Oculta las preguntas.
    resultScreen.hidden = false; // Muestra los resultados.
    scoreElement.textContent = `${score} de ${activeQuestions.length} respuestas correctas`; // Escribe el puntaje.
    if (percentage === 100) { resultTitle.textContent = "¡Excelente!"; resultMessage.textContent = "¡Las acertaste todas! Se nota que sabes cuidar el agua."; } // Felicita por el puntaje perfecto.
    else if (percentage >= 70) { resultTitle.textContent = "¡Muy bien!"; resultMessage.textContent = "Ya tienes buenos hábitos para ahorrar agua."; } // Mensaje para un buen puntaje.
    else if (percentage >= 40) { resultTitle.textContent = "¡Vas aprendiendo!"; resultMessage.textContent = "Con algunos cambios sencillos puedes ahorrar más agua."; } // Mensaje para un puntaje intermedio.
    else { resultTitle.textContent = "¡Sigue intentando!"; resultMessage.textContent = "Repasa algunos consejos y vuelve a jugar."; } // Mensaje para volver a intentar.
    showReview(); // Muestra cuáles respuestas fueron incorrectas.
} // Termina la función de resultados.
function showReview() { // Prepara la lista de respuestas incorrectas.
    answerReview.replaceChildren(); // Limpia la revisión de la partida anterior.
    const wrongAnswers = activeQuestions.map((question, index) => ({ question, index, selected: answers[index] })).filter(item => item.selected !== item.question[2]); // Encuentra las respuestas incorrectas.
    if (wrongAnswers.length === 0) { // Comprueba si todas las respuestas fueron correctas.
        const message = document.createElement("p"); // Crea un mensaje de felicitación.
        message.textContent = "¡No te equivocaste en ninguna!"; // Escribe el mensaje para el puntaje perfecto.
        answerReview.append(message); // Muestra el mensaje.
        return; // Termina porque no hay errores que revisar.
    } // Termina la comprobación de respuestas correctas.
    const list = document.createElement("ol"); // Crea una lista numerada de errores.
    wrongAnswers.forEach(item => { // Recorre cada pregunta incorrecta.
        const entry = document.createElement("li"); // Crea un elemento de lista.
        const prompt = document.createElement("p"); // Crea el texto de la pregunta.
        prompt.textContent = `Pregunta ${item.index + 1}: ${item.question[0]}`; // Muestra el número y el enunciado.
        const chosenAnswer = document.createElement("p"); // Crea el texto de la respuesta elegida.
        chosenAnswer.textContent = `Tu respuesta: ${item.question[1][item.selected]}`; // Muestra lo que eligió el usuario.
        const correctAnswer = document.createElement("p"); // Crea el texto de la respuesta correcta.
        correctAnswer.textContent = `Respuesta correcta: ${item.question[1][item.question[2]]}`; // Muestra la opción correcta.
        entry.append(prompt, chosenAnswer, correctAnswer); // Agrupa la información de la pregunta.
        list.append(entry); // Añade la pregunta a la lista.
    }); // Termina de recorrer los errores.
    answerReview.append(list); // Muestra la lista en los resultados.
} // Termina la revisión de respuestas.
startButton.addEventListener("click", startQuiz); // Comienza una partida al pulsar el botón.
nextButton.addEventListener("click", nextQuestion); // Avanza al pulsar Siguiente.
backButton.addEventListener("click", goBack); // Regresa al pulsar Atrás.
restartButton.addEventListener("click", startQuiz); // Inicia otra partida desde los resultados.
infoButton.addEventListener("click", () => infoDialog.showModal()); // Abre las instrucciones.
closeInfoButton.addEventListener("click", () => infoDialog.close()); // Cierra las instrucciones.
infoDialog.addEventListener("click", event => { if (event.target === infoDialog) infoDialog.close(); }); // Cierra al pulsar fuera de la ventana.