// Limitless · español neutro · áreas, objetivos y planes de los tres niveles
window.LES=window.LES||{};
const _w=(a,b,c,d)=>[a,b,c,d];
Object.assign(LES,{
AREAS:{
 procrastinazione:['Procrastinación','Pospongo las cosas importantes, incluso cuando sé que debería hacerlas.','Empiezo muchas cosas y termino pocas.'],
 concentrazione:['Concentración','Me distraigo con facilidad, también con el teléfono.','Me cuesta mantenerme en una tarea más de veinte minutos.'],
 stress:['Estrés y sobrecarga','Me siento bajo presión casi todo el tiempo.','Tengo la sensación de que las cosas por hacer me sobrepasan.'],
 energia:['Energía y motivación','Me siento cansado o sin fuerzas incluso después de descansar.','Me faltan ganas, incluso para las cosas que me importan.'],
 perfezionismo:['Perfeccionismo','Antes de empezar quiero tenerlo todo claro y bajo control.','Me cuesta dar por terminado un trabajo, aunque ya lo esté.'],
 confini:['Decir que no','Me cuesta decir que no, incluso cuando ya estoy saturado.','Pongo lo que quieren los demás por delante de lo que necesito yo.'],
 fiducia:['Confianza en ti','Me critico duramente cuando no rindo como quisiera.','Dudo de mí y de mis capacidades, incluso cuando tengo buenas razones para confiar.'],
 relazioni:['Relaciones y comunicación','Me cuesta decir con claridad lo que pienso.','En las discusiones reacciono por impulso, y luego me arrepiento.']
},
AIM:{procrastinazione:'Vencer la procrastinación',concentrazione:'Entrenar la concentración',stress:'Manejar el estrés y la sobrecarga',energia:'Recuperar energía y motivación',perfezionismo:'Soltar el perfeccionismo',confini:'Aprender a decir que no',fiducia:'Construir confianza en mí',relazioni:'Comunicar con más claridad y calma'},
FEEL:{sicuro:['Más seguro de mí','más seguro de mí'],focus:['Concentrado','más concentrado'],calma:['Tranquilo','más tranquilo'],energia:['Con energía','con más energía'],realizzato:['Realizado','más realizado']},
GROWTH:{
 procrastinazione:'Me doy cuenta de que empiezo antes, aunque tenga dudas.',
 concentrazione:'Logro quedarme en una cosa más tiempo, y me siento menos disperso.',
 stress:'Cuando llega la presión, me detengo un momento en lugar de reaccionar.',
 energia:'Llego a la noche menos agotado, y con más ganas de hacer.',
 perfezionismo:'Cierro las cosas sin darles vueltas durante días.',
 confini:'Digo que no con calma, y me siento respetado en lugar de usado.',
 fiducia:'Cuando me equivoco, me hablo como le hablaría a un amigo.',
 relazioni:'En las discusiones escucho antes de responder, y me hago entender.'
},
GOALHINT:{
 procrastinazione:'Ej. Cada mañana 25 minutos en lo más importante, antes de abrir el correo.',
 concentrazione:'Ej. Durante la primera hora de trabajo, el teléfono se queda en otra habitación.',
 stress:'Ej. Cuando siento subir la tensión, tres respiraciones lentas y la pregunta: ¿qué depende de mí?',
 energia:'Ej. A la cama antes de las 23:30 y una caminata de 20 minutos al día.',
 perfezionismo:'Ej. Entrego las cosas cuando están «suficientemente bien», sin una última ronda de retoques.',
 confini:'Ej. Antes de decir que sí a un pedido, respondo «te confirmo mañana».',
 fiducia:'Ej. Cada noche escribo algo que hice bien, aunque sea pequeño.',
 relazioni:'Ej. Antes de responder en una discusión, reformulo lo que dijo el otro.'
},
LEVELS:[['Base','Aprender el gesto'],['Hábito','Volverlo automático'],['Maestría','Llevarlo a las situaciones difíciles']],
PLAN:{
 procrastinazione:{why:'Posponemos para evitar una sensación desagradable, no por pereza. El plan baja el umbral para empezar y después lo vuelve automático.',weeks:[
  _w('Empezar en pequeño','Empezar es lo más difícil: un primer paso de dos minutos esquiva la resistencia, y una vez en marcha normalmente se sigue.','Toma lo que estás posponiendo y da el primer paso de dos minutos, con el temporizador de Turbo.','parti'),
  _w('Si… entonces','Decidir de antemano cuándo y dónde harás algo («si son las 9 y estoy en la oficina, entonces abro el presupuesto») aumenta claramente la probabilidad de hacerlo. Son las intenciones de implementación (Gollwitzer).','Por la mañana, en la intención, escribe una frase «Cuando… entonces…» para lo más importante, y hazlo en ese momento.',null),
  _w('Perdonarse y volver a empezar','Quien se juzga con dureza por haber pospuesto tiende a posponer más la vez siguiente; quien se perdona vuelve a empezar antes (Wohl y colegas, 2010).','Por la noche, si pospusiste algo, nada de juicios: escribe qué te frenó y el primer paso para mañana.',null)]},
 concentrazione:{why:'La atención se entrena como un músculo, pero primero hay que quitar lo que la vacía. El plan quita las distracciones y después alarga los tiempos.',weeks:[
  _w('Quitar las distracciones','Cada notificación rompe el hilo, y retomarlo cuesta minutos. Incluso tener el teléfono a la vista puede distraer.','Durante un bloque de trabajo al día, el teléfono se queda en otra habitación, en silencio.',null),
  _w('Una cosa a la vez','La multitarea no existe: saltamos de una tarea a otra, y cada salto cuesta. Trabajar en bloques sobre una sola cosa rinde más.','Un bloque de 25 minutos al día en una sola cosa, con el temporizador de Turbo. Las distracciones que se te ocurran, anótalas en una hoja en lugar de seguirlas.','parti'),
  _w('Alargar el aliento','Con la práctica los bloques pueden alargarse. Las pausas de verdad, lejos de las pantallas, recargan la atención.','Lleva el bloque a 45 minutos, y luego una pausa de verdad: de pie, caminando, sin teléfono.','parti')]},
 stress:{why:'El estrés crece cuando todo parece urgente y fuera de control. El plan vacía la cabeza, separa lo que depende de ti de lo que no, y aligera la carga.',weeks:[
  _w('Vaciar la cabeza','Escribir lo que te preocupa libera la mente: lo que queda anotado deja de dar vueltas en la cabeza.','Cada noche, en la lista de mañana, escribe todo lo que te pesa. Por la mañana elige solo tres prioridades.',null),
  _w('Lo que depende de ti','La distinción de Epicteto es el corazón de la terapia cognitiva moderna: cambiar el juicio sobre las cosas cambia cómo las vives.','Cuando sube la tensión: un minuto de respiración lenta, con la exhalación más larga que la inhalación, y luego Turbo con la lente de Epicteto.','chiaro:epitteto'),
  _w('Quitar lo superfluo','La carga también se reduce quitando: no todo lo que llega tienes que hacerlo tú, ni ahora.','Quita, pospón o delega una cosa. Si hace falta un no, prepáralo con «Tengo que decirlo bien».','dire')]},
 energia:{why:'La energía depende del sueño, del movimiento y de lo que haces: a menudo la motivación llega después de la acción, no antes. El plan trabaja las tres cosas.',weeks:[
  _w('El sueño','Dormir con horarios regulares es una de las palancas más fuertes sobre la energía y el ánimo. El check-in de la mañana lo mide.','Acuéstate cada noche a la misma hora, y sin pantallas en la media hora anterior.',null),
  _w('Moverse','La actividad física regular mejora la energía y el ánimo y reduce la ansiedad; la luz de la mañana ayuda al ritmo del sueño.','Veinte minutos de caminata al día, mejor por la mañana y al aire libre.',null),
  _w('La acción antes de las ganas','Esperar a tener ganas para actuar a menudo no funciona: es haciendo cosas que importan como vuelven las ganas. Es la activación conductual.','Haz una pequeña cosa que te importe, aunque no tengas ganas, y por la noche observa cómo te sientes.','parti')]},
 perfezionismo:{why:'El perfeccionismo nace del miedo al error y al juicio. El plan pone límites al tiempo y hace pequeños experimentos para ver qué pasa de verdad.',weeks:[
  _w('Un tiempo máximo','Sin límite, un trabajo se alarga hasta el infinito. Un tiempo fijado antes te obliga a elegir lo que importa.','Antes de empezar un trabajo decide cuánto tiempo le das, con el temporizador de Turbo, y cuando suene lo cierras.','parti'),
  _w('El experimento del «suficientemente bien»','El perfeccionismo prevé catástrofes que casi nunca llegan. Ponerlas a prueba es la forma más eficaz de ponerlas en su lugar.','Una vez al día entrega algo «suficientemente bien», y por la noche escribe qué pasó realmente.',null),
  _w('Del defecto al progreso','Mirar solo lo que falta quita energía. Mirar lo que hiciste la devuelve.','Por la noche escribe lo que terminaste hoy, no lo que faltaba. Si te criticas, Turbo con la lente de las trampas de la mente.','chiaro:bias')]},
 confini:{why:'Decir siempre que sí les quita tiempo y energía a las cosas que te importan. El plan entrena el no paso a paso, del más fácil al más difícil.',weeks:[
  _w('Tomarse tiempo','El sí automático nace de la prisa. Un espacio entre el pedido y la respuesta te permite elegir en lugar de ceder.','Ante cada pedido, antes de decir que sí, responde «te confirmo».',null),
  _w('El no amable','El no se aprende como todo: empezando por los pequeños. La fórmula: gracias, no, y una alternativa si la hay.','Un no al día, aunque sea pequeño. Los difíciles, prepáralos con «Tengo que decirlo bien».','dire'),
  _w('Tus prioridades primero','Si tu tiempo no está en la agenda, lo toman los demás.','Bloquea en la agenda el tiempo para tus cosas importantes, como una cita, y defiéndelo.',null)]},
 fiducia:{why:'La confianza en uno mismo no nace de las frases motivacionales sino de las pruebas: de la experiencia de lograrlo. El plan reúne pruebas, desarma la autocrítica y amplía los límites.',weeks:[
  _w('Reunir pruebas','El cerebro recuerda más los errores que los éxitos. Anotar lo que haces bien equilibra el cuadro.','Cada noche, entre las tres cosas que salieron bien, pon una que hiciste tú, y por qué salió bien.',null),
  _w('El tribunal interior','La autocrítica está hecha de interpretaciones, no de hechos. Separarlos le quita fuerza al juez interior.','Cuando te critiques, Turbo «No lo tengo claro» con la lente de las trampas de la mente: hechos contra juicios.','chiaro:bias'),
  _w('Pequeños retos','La confianza en uno mismo crece sobre todo logrando cosas un poco difíciles (Bandura, autoeficacia).','Una pequeña cosa un poco fuera de tu zona de confort, y por la noche anota cómo te fue.','parti')]},
 relazioni:{why:'Se comunica bien cuando se escucha de verdad, se dice con claridad lo que se piensa y se sabe esperar cuando sube el enojo. El plan entrena las tres cosas.',weeks:[
  _w('Escuchar','Sentirse comprendido abre a las personas. Reformular lo que dijo el otro es la forma más sencilla de demostrarlo.','En cada conversación importante, antes de responder, reformula: «Si entendí bien…».',null),
  _w('Decirlo claro','Primero el punto, luego los motivos, luego la petición: quien escucha entiende enseguida adónde vas.','Una conversación o un mensaje al día con el mensaje en tres partes. Los difíciles, con «Tengo que decirlo bien».','dire'),
  _w('Esperar antes de reaccionar','«El mayor remedio de la ira es la demora» (Séneca). Quien espera antes de responder elige sus palabras en lugar de padecerlas.','Cuando te irrites, espera antes de responder y busca la mejor interpretación de lo que hizo el otro: la lente del principio de caridad.','chiaro:carita')]}
},
PLAN2:{
 procrastinazione:{why:'Los hábitos nacen repitiendo el mismo gesto en el mismo contexto: después de un tiempo arrancan solos, sin necesidad de fuerza de voluntad.',weeks:[
  _w('Misma hora, mismo lugar','Un gesto repetido siempre en el mismo contexto se vuelve automático: es el propio contexto el que lo pone en marcha.','Un bloque de trabajo en lo importante cada día a la misma hora y en el mismo lugar, con el temporizador de Turbo.','parti'),
  _w('Prepararlo la noche anterior','Decidir por la noche el primer paso de mañana quita la elección por la mañana, cuando la resistencia es más fuerte.','Por la noche, en la lista de mañana, escribe el primer paso concreto de lo más importante, y por la mañana empieza por ahí.',null),
  _w('Cambiar el entorno','Es más fácil cambiar el entorno que resistir las tentaciones: quien parece tener más autocontrol a menudo simplemente se expone menos a las distracciones.','Antes del bloque de trabajo cierra el correo y los chats y deja el teléfono lejos. Por la noche anota qué escapatoria te tentó más.',null)]},
 concentrazione:{why:'Quitadas las distracciones, la concentración se consolida con un ritual de inicio, con horarios fijos para las cosas pequeñas y con un entrenamiento directo de la atención.',weeks:[
  _w('El ritual de inicio','Un pequeño ritual siempre igual le dice al cerebro que es el momento de concentrarse.','Antes de cada bloque: escritorio despejado, una línea con el objetivo del bloque, luego el temporizador.','parti'),
  _w('Agrupar las cosas pequeñas','Revisar el correo y los mensajes en horarios fijos, en lugar de todo el tiempo, reduce las interrupciones y también el estrés (Kushlev y Dunn, 2015).','Revisa el correo y los mensajes solo tres veces al día, en horarios fijos.',null),
  _w('Entrenar la atención','Unos minutos al día de atención a la respiración entrenan justamente el gesto de la concentración: darse cuenta de que la mente se escapó y traerla de vuelta.','Cinco minutos al día sentado, con atención a la respiración. Cada vez que la mente se escape, tráela de vuelta sin juzgarte.',null)]},
 stress:{why:'Aligerada la carga, el nivel 2 construye los hábitos que mantienen bajo el estrés: la recuperación, el cierre del día y el movimiento.',weeks:[
  _w('La recuperación','El estrés hace daño sobre todo cuando falta la recuperación. Desconectar de verdad, aunque sea poco, permite que el cuerpo vuelva al equilibrio.','Cada día dos pausas de verdad de 10 minutos, lejos de las pantallas: caminar, mirar afuera, respirar.',null),
  _w('Cerrar el día','Un ritual de cierre del trabajo ayuda a la mente a desconectar por la noche, en lugar de seguir dando vueltas a lo pendiente.','Al terminar el trabajo escribe tres líneas: qué cerraste, qué queda abierto, el primer paso de mañana. Luego cierra de verdad.',null),
  _w('Descargar con el cuerpo','La actividad física es una de las formas más eficaces de descargar la tensión acumulada.','Treinta minutos de movimiento al día: caminata rápida, bicicleta, gimnasio o un partido.',null)]},
 energia:{why:'El nivel 2 estabiliza las bases de la energía: el ritmo del día, la forma de comer y la elección de lo que te recarga.',weeks:[
  _w('El ritmo','Despertarse a la misma hora todos los días, fin de semana incluido, estabiliza el ritmo del sueño.','Despertador a la misma hora todos los días, sábado y domingo incluidos, y diez minutos de luz al aire libre en cuanto puedas.',null),
  _w('Comer para tener energía','Las comidas muy pesadas o muy azucaradas dan un pico y luego una caída. Comer a horarios regulares ayuda a mantener la energía estable.','Comidas a horarios regulares, un vaso de agua antes de cada comida, y nada de café después de las 15.',null),
  _w('Lo que recarga','Algunas actividades recargan y otras vacían. Darse cuenta permite elegir.','Cada noche anota una actividad que te dio energía y una que te la quitó. Al final de la semana elige qué aumentar.',null)]},
 perfezionismo:{why:'El nivel 2 convierte el «suficientemente bien» en un hábito y cambia la relación con los pequeños errores.',weeks:[
  _w('El estándar adecuado','No todo merece el mismo cuidado. Decidir antes cuánto importa algo evita tratarlo todo como si fuera el trabajo más importante.','Antes de cada trabajo decide si es de 60, 80 o 100 por ciento, y detente ahí.',null),
  _w('Pequeños errores a propósito','Exponerse poco a poco a pequeños errores, y ver que no pasa nada grave, reduce el miedo a equivocarse.','Cada día deja a propósito un pequeño defecto sin importancia, por ejemplo un correo sin releerlo tres veces. Por la noche anota qué pasó.',null),
  _w('Mostrar el trabajo a medias','Pedir una opinión sobre un trabajo sin terminar permite corregir el rumbo antes, y le quita peso al juicio final.','Muéstrale a alguien un trabajo a medias y pide su opinión. Prepáralo con «Tengo que decirlo bien».','dire')]},
 confini:{why:'El nivel 2 convierte los límites en un hábito: prioridades claras, noes más breves y una culpa que pesa cada vez menos.',weeks:[
  _w('Las prioridades por escrito','Es más fácil decir que no cuando sabes a qué estás diciendo que sí. Las prioridades escritas se vuelven un criterio para elegir.','Escribe tus tres prioridades del mes. Cada pedido pasa por una pregunta: ¿me acerca a estas?',null),
  _w('El no breve','Las justificaciones largas invitan a negociar. Un no breve y amable es más claro, y también más respetuoso.','Cada día un no breve, con una razón como máximo. Los difíciles, con «Tengo que decirlo bien».','dire'),
  _w('La culpa','Sentir culpa después de un no es normal y pasa. Observarla sin obedecerla la debilita.','Después de cada no, anota cuánta culpa sientes del 1 al 10, y una hora después otra vez. Mira cuánto baja.',null)]},
 fiducia:{why:'El nivel 2 consolida la confianza: cumplir las promesas que te haces a ti mismo y cambiar la forma en que te hablas.',weeks:[
  _w('Promesas pequeñas, cumplidas','La confianza en uno mismo crece como la confianza en los demás: cumpliendo las promesas.','Cada mañana prométete una cosa pequeña, y cúmplela. Por la noche anota si la hiciste.',null),
  _w('Cómo te hablas','Hablarse a uno mismo con el propio nombre, como se haría con un amigo, ayuda a tomar distancia de los pensamientos negativos (Kross y colegas, 2014).','Cuando te critiques, reformula la frase usando tu nombre: «(tu nombre), ¿qué necesitas ahora?».',null),
  _w('Presencia','La respiración y el ritmo de la voz también te mandan señales a ti. No hacen milagros, pero ayudan a sentirte más presente.','Antes de un momento importante: un minuto de respiración lenta, y luego habla más despacio de lo habitual.',null)]},
 relazioni:{why:'El nivel 2 lleva la buena comunicación a las conversaciones de todos los días y a los momentos de tensión.',weeks:[
  _w('Hacer preguntas','Quien hace preguntas de seguimiento cae mejor y entiende más (Huang y colegas, 2017).','En cada conversación importante, haz al menos dos preguntas de seguimiento antes de dar tu opinión.',null),
  _w('El feedback útil','Un feedback funciona cuando describe un comportamiento preciso y su efecto, no cuando juzga a la persona.','Una vez al día da un feedback: «cuando hiciste X, el efecto fue Y». Alterna los positivos con los críticos.','dire'),
  _w('Las conversaciones pendientes','Las conversaciones que se posponen suelen empeorar. Prepararlas las hace posibles.','Elige una conversación que estés posponiendo y tenla antes de que termine la semana, preparándola con «Tengo que decirlo bien».','dire')]}
},
PLAN3:{
 procrastinazione:{why:'Los proyectos largos se posponen porque la meta está lejos y es vaga. El nivel 3 la acerca con etapas, prioridades y alguien ante quien rendir cuentas.',weeks:[
  _w('Dividir el proyecto','Una meta lejana no empuja, las etapas cercanas sí. Los plazos intermedios ayudan más que un único plazo final (Ariely y Wertenbroch, 2002).','Toma el proyecto que llevas más tiempo posponiendo, divídelo en etapas con una fecha cada una, y cada día da un paso de la etapa de esta semana.','chiaro:cartesio'),
  _w('Lo más difícil primero','La primera hora del día suele ser la de más energía y menos interrupciones: usarla para lo que más evitas lo quita de en medio.','Cada mañana, antes que todo lo demás, 45 minutos en lo que más evitas.','parti'),
  _w('Rendir cuentas','Decirle a alguien lo que vas a hacer, y luego contarle cómo te fue, ayuda a mantener el compromiso.','Elige a una persona y mándale cada viernes tres líneas: qué habías prometido, qué hiciste, qué harás. La primera vez, prepáralas con «Tengo que decirlo bien».','dire')]},
 concentrazione:{why:'El nivel 3 lleva la concentración a los trabajos difíciles y largos, y la protege de los pedidos de los demás.',weeks:[
  _w('El bloque largo','Los trabajos complejos necesitan tiempos largos sin interrupciones: dos horas completas valen más que un día hecho pedazos.','Una vez al día, un bloque de 90 minutos en un trabajo difícil, con una pausa breve a la mitad.','parti'),
  _w('Proteger el tiempo','Si el tiempo para concentrarte no está en la agenda, lo ocupan los demás.','Pon en la agenda los bloques de trabajo profundo y avisa a quien trabaja contigo cuándo no estás disponible. Prepáralo con «Tengo que decirlo bien».','dire'),
  _w('Menos ruido','Quitar por unos días los estímulos superfluos (redes sociales, noticias) muestra cuánto te quitan.','Nada de redes sociales ni noticias hasta la noche, cada día de esta semana. Por la noche anota lo que notaste.',null)]},
 stress:{why:'El nivel 3 trabaja sobre cómo lees las situaciones difíciles: el estrés también depende de cómo interpretas lo que pasa.',weeks:[
  _w('Releer la situación','Cambiar la interpretación de una situación (la reevaluación cognitiva) reduce el estrés más que intentar sofocarlo (Gross).','Cada vez que algo te inquiete, Turbo «No lo tengo claro»: hechos, interpretaciones y una lectura distinta.','chiaro'),
  _w('La premeditación','Imaginar de antemano las dificultades, como hacían los estoicos, le quita fuerza a la sorpresa y prepara la respuesta.','Por la mañana, en la premeditación, elige la situación más tensa del día y decide cómo quieres responder.',null),
  _w('Las proporciones','Mucho estrés viene de cosas que no van a importar. Preguntarse si importará dentro de un año pone las cosas en proporción.','Cada noche toma una preocupación y pásala por la lente de Séneca: ¿seguirá importando dentro de un año?','chiaro:seneca')]},
 energia:{why:'El nivel 3 une la energía al sentido: se tienen más ganas cuando lo que haces está conectado con lo que te importa.',weeks:[
  _w('Tus valores','La motivación dura más cuando una actividad está conectada con un valor personal, no solo con una obligación.','Escribe tres valores que te importan. Cada día haz algo que sirva al menos a uno.',null),
  _w('Entrenar de verdad','El ejercicio regular y un poco exigente da más energía y mejora el sueño.','Tres entrenamientos esta semana en los que de verdad te canses: correr, un partido, el gimnasio.',null),
  _w('El proyecto que te enciende','Tener algo tuyo en lo que trabajar, por elección, da energía también al resto del día.','Veinte minutos al día en un proyecto que te apasione, solo para ti.','parti')]},
 perfezionismo:{why:'El nivel 3 trabaja sobre las creencias que hay debajo del perfeccionismo: el vínculo entre tu valor y el resultado.',weeks:[
  _w('Tu valor no es el resultado','El perfeccionismo suele atar el valor personal al rendimiento. Separarlos es el corazón del trabajo sobre el perfeccionismo.','Cuando un trabajo no sale como querías, Turbo con la lente de las trampas de la mente: «si me equivoco valgo menos», ¿es un hecho o una interpretación?','chiaro:bias'),
  _w('La amabilidad contigo mismo','Tratarse con comprensión después de un error, en lugar de con dureza, aumenta las ganas de mejorar (Breines y Chen, 2012).','Cada noche escribe un error del día y lo que le dirías a un amigo que lo hubiera cometido.',null),
  _w('Cerrar y soltar','Sísifo feliz: el valor también está en el hacer, no solo en el resultado perfecto.','Cada día cierra algo que llevabas demasiado tiempo retocando, y pasa a otra cosa.',null)]},
 confini:{why:'El nivel 3 lleva los límites a las relaciones más cercanas y a las de poder: familia, clientes, socios.',weeks:[
  _w('Pedir lo que necesitas','Los límites no son solo noes: también son pedidos. Quien pide con claridad obtiene más y acumula menos rencor.','Cada día pide de forma directa algo que necesitas. Prepara los pedidos importantes con «Tengo que decirlo bien».','dire'),
  _w('El sí con condiciones','Entre el sí y el no están las condiciones: «sí, si…». Es la forma más fuerte de decir que sí.','Ante el próximo pedido importante no respondas ni sí ni no: propón tus condiciones.','dire'),
  _w('Las relaciones que te vacían','Algunas relaciones siempre piden y dan poco. Verlas con claridad es el primer paso para cambiarlas.','Toma una relación que te pesa y pásala por Turbo con la lente de Maquiavelo: ¿quién tiene qué interés, y tú qué ganas?','chiaro:machiavelli')]},
 fiducia:{why:'El nivel 3 pone a prueba la confianza con retos reales: exponerse, escuchar las críticas, decidir solo.',weeks:[
  _w('Exponerse','La confianza crece sobre todo haciendo cosas que dan un poco de miedo y descubriendo que puedes (Bandura).','Elige tres retos reales para la semana, uno cada dos días: hablar en una reunión, proponer una idea, pedir algo grande.','dire'),
  _w('Escuchar las críticas','Tener confianza no significa no recibir críticas, sino escuchar una crítica sin derrumbarse y quedarse con lo que sirve.','Pídele a una persona de confianza una opinión sincera sobre algo que haces. Escucha, agradece, y luego pásalo por Turbo con la lente del principio de caridad.','chiaro:carita'),
  _w('Decidir solo','Cada decisión tomada y llevada adelante refuerza la confianza en tu criterio.','Cada día toma una decisión que estabas posponiendo, aunque sea pequeña, sin pedir confirmación. Si es grande, Turbo con la lente «Decidir».','chiaro:decidere')]},
 relazioni:{why:'El nivel 3 lleva la comunicación adonde más importa: convencer, manejar los conflictos, hablar ante un grupo.',weeks:[
  _w('Convencer','Se convence mejor partiendo de lo que le interesa al otro, no de lo que te interesa a ti.','Antes de cada propuesta importante escribe qué gana el otro, y empieza por ahí.','dire'),
  _w('El conflicto constructivo','En un desacuerdo conviene separar a las personas del problema y buscar los intereses detrás de las posiciones (Fisher y Ury, «Obtenga el sí»).','En el próximo desacuerdo pregunta: «¿Qué te preocupa realmente?», y busca el interés detrás de la posición.','chiaro:carita'),
  _w('Hablar ante un grupo','Hablar delante de otros se entrena como todo lo demás: intervenciones breves, preparadas, repetidas.','Cada día una breve intervención preparada en tres partes: en una reunión, con el equipo, con la familia.','dire')]}
}
});
