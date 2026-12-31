**28/12/2026:** He configurat el repositori amb la branca entrega i he completat la Tasca 1 (carregarEstat i desarEstat).
Al principi em costava la sintaxi de JavaScript i algunes coses de la seva lògica com per exemple en el moment de validar les llistes perquè typeof retorna "object" i he hagut de fer servir Array.isArray().
He decidit sortir ràpid de carregarEstat() amb un return si no hi ha res desat o si falla el JSON.parse() dins del try/catch per no perdre els valors per defecte.

**29/12/2026:** Avui he completat els filtres de torn, districte, prioritat i cerca (pintarCartes), afegint també el canvi visual dels botons. Per a l'ordenació de la Tasca 3 sense fer servir sort(), he decidit crear dos bucles de for anidats que el que fan es recórrer el valors posibles, y despres comprobar si la prioritat o el pes coincideixen i afegir-les a la nova llista, mantenint així l'ordre original en cas d'empat.

**30/12/2026:** Avui he completat les tasques 4 i 5, amb les seves funcions que modifiquen el resum, l'inventari, el progres per districte i l'historial. Com deia l'enunciat vaig buidar les llistes sense fer servir innerHtml, fent un .textContent = "" i vaig interioritzar molt més els conceptes de (<li> i <span>) juntament amb createElement() , className i appendChild().

**01/01/2027:** Avui he conectat els filtres amb event.target.value i la logica de marcar/desfer cartes a alternarEnllestida(). He après a fer servir addEventListener amb la funcio de la fletxa per posar en espera una accio. També controlo que no se superin els 25 kg ni falti estoc abans de marcar una carta, i guardo les 8 últimes accions a l'historial.


